const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.use("/api/auth", authRoutes);

// Wrap MongoDB connection and server listening inside a Promise
const startServer = () => {
  return new Promise(async (resolve, reject) => {
    try {
      // 1. Establish Database Connection
      await connectDB();

      // 2. Start listening on the server port
      const PORT = process.env.PORT || 5000;
      const server = app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        resolve(server);
      });

      // Handle server connection errors
      server.on("error", (error) => {
        reject(error);
      });

    } catch (error) {
      reject(error);
    }
  });
};

// Start the initialization sequence
startServer()
  .then(() => {
    console.log("PsyCare AI Backend initialized successfully.");
  })
  .catch((err) => {
    console.error("PsyCare AI Backend failed to start:", err);
    process.exit(1);
  });