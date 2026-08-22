import { Redis } from "ioredis";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

class MockRedis {
  private store = new Map<string, string>();
  private sets = new Map<string, Set<string>>();
  private expiries = new Map<string, number>();
  private listeners: Record<string, Function[]> = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
    if (event === "connect") {
      setTimeout(() => callback(), 10);
    }
    return this;
  }

  async connect() {
    logger.warn("⚠️ Redis is running in MEMORY-MOCK mode.");
    return Promise.resolve();
  }

  async ping() {
    return "PONG";
  }

  async get(key: string) {
    const expiry = this.expiries.get(key);
    if (expiry && expiry < Date.now()) {
      this.store.delete(key);
      this.expiries.delete(key);
      return null;
    }
    return this.store.get(key) || null;
  }

  async set(key: string, value: string, ...args: any[]) {
    this.store.set(key, value);
    for (let i = 0; i < args.length; i++) {
      if (typeof args[i] === "string" && args[i].toUpperCase() === "EX") {
        const seconds = parseInt(args[i + 1], 10);
        if (!isNaN(seconds)) {
          this.expiries.set(key, Date.now() + seconds * 1000);
        }
      }
    }
    return "OK";
  }

  async del(key: string) {
    this.store.delete(key);
    this.expiries.delete(key);
    this.sets.delete(key);
    return 1;
  }

  async sadd(key: string, member: string) {
    if (!this.sets.has(key)) {
      this.sets.set(key, new Set());
    }
    this.sets.get(key)!.add(member);
    return 1;
  }

  async sismember(key: string, member: string) {
    const set = this.sets.get(key);
    return set && set.has(member) ? 1 : 0;
  }
}

// Create real Redis client
const realRedis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 1, // Minimize retry attempts before falling back
  lazyConnect: true,
  connectTimeout: 2000, // Timeout after 2s
});

let activeClient: any = realRedis;
export let isRedisMock = false;

// Proxy wrapper to forward all ioredis calls dynamically
export const redis = new Proxy({} as any, {
  get(target, prop) {
    if (typeof activeClient[prop] === "function") {
      return activeClient[prop].bind(activeClient);
    }
    return activeClient[prop];
  },
});

realRedis.on("connect", () => {
  logger.info("Redis connected successfully.");
});

realRedis.on("error", (err) => {
  // If we haven't switched to mock yet, log the error
  if (!isRedisMock) {
    logger.error("Redis connection error:", err);
  }
});

export const connectRedis = async (): Promise<void> => {
  logger.info("Connecting to Redis...");
  try {
    await realRedis.connect();
    logger.info("Redis connected successfully.");
  } catch (error) {
    logger.warn("⚠️ Failed to connect to Redis server. Falling back to In-Memory Mock Redis.");
    activeClient = new MockRedis();
    isRedisMock = true;
    await activeClient.connect();
  }
};
