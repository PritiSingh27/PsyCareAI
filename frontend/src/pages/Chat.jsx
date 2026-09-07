import React, { useState, useContext, useEffect, useRef } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Send, Bot, User, ShieldAlert, Sparkles } from "lucide-react";

const Chat = () => {
  const { chatHistory, sendChatMessage } = useContext(AppContext);
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSend = (text) => {
    const trimmed = (text || message).trim();
    if (!trimmed) return;
    sendChatMessage(trimmed);
    setMessage("");
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestions = [
    "I'm feeling stressed about school/work",
    "How can I manage sudden anxiety?",
    "Can you suggest a quick breathing exercise?",
    "I'm having trouble sleeping tonight"
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Chat Content */}
          <div className="lg:col-span-9 flex flex-col" style={{ minHeight: "75vh" }}>
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col flex-1 overflow-hidden theme-transition">

              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 border-b border-slate-100 dark:border-slate-800 text-left">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-2xl p-3 text-indigo-600 dark:text-indigo-400">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                      AI Support Chat
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                      Talk through what's on your mind and receive supportive, non-emergency guidance.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Support Bot Online
                  </span>
                </div>
              </div>

              {/* Mandatory Non-Emergency Safety Banner */}
              <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-3 text-xs text-amber-800 dark:text-amber-300 font-semibold flex items-center gap-2.5 text-left">
                <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  PsyCareAI provides supportive guidance and does not replace professional mental-health care. If you are in immediate danger, contact local emergency services or a crisis helpline.
                </span>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5 text-left">
                {chatHistory.map((msg) => (
                  <div key={msg.id}>
                    {msg.sender === "ai" ? (
                      /* AI Message */
                      <div className="flex items-start gap-3">
                        <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-full p-2.5 flex-shrink-0 mt-0.5">
                          <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div className="max-w-lg">
                          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-tl-md px-5 py-4 border border-slate-100 dark:border-slate-700/60">
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{msg.text}</p>
                          </div>
                          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 ml-1 font-medium">{msg.timestamp}</p>
                        </div>
                      </div>
                    ) : (
                      /* User Message */
                      <div className="flex items-start gap-3 justify-end">
                        <div className="max-w-lg">
                          <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-md px-5 py-4 shadow-xs">
                            <p className="text-sm leading-relaxed">{msg.text}</p>
                          </div>
                          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 mr-1 text-right font-medium">{msg.timestamp}</p>
                        </div>
                        <div className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full p-2.5 flex-shrink-0 mt-0.5">
                          <User className="w-4 h-4" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-full p-2.5">
                      <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl px-4 py-3 border border-slate-100 dark:border-slate-700/60 flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Starter Prompt Suggestions */}
              <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 flex flex-wrap gap-2 text-left">
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 self-center mr-1">
                  Suggested topics:
                </span>
                {suggestions.map((topic, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(topic)}
                    className="text-xs px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              {/* Message Input Box */}
              <div className="p-4 sm:p-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type what's on your mind..."
                    className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 font-medium"
                  />
                  <button
                    onClick={() => handleSend()}
                    disabled={!message.trim()}
                    className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl font-bold text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer shrink-0"
                  >
                    <span>Send</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;