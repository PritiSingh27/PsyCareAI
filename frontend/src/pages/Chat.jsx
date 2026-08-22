import React, { useState, useContext, useEffect, useRef } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Send, Bot, User, Mic, Sparkles } from "lucide-react";

const Chat = () => {
  const { chatHistory, sendChatMessage } = useContext(AppContext);
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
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

  const handleVoiceSend = (text) => {
    handleSend(text);
    setShowVoiceModal(false);
  };

  const suggestions = ["I feel stressed", "I am anxious", "I need help", "Hello"];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 flex flex-col" style={{ minHeight: "75vh" }}>
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col flex-1 overflow-hidden theme-transition">

              {/* Header Bar */}
              <div className="flex items-center gap-4 px-6 py-5 border-b border-slate-100 dark:border-slate-800 text-left">
                <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-full p-3">
                  <Bot className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-slate-800 dark:text-white">PsyCare AI Assistant</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Your empathetic mental-health companion</p>
                </div>
                <span className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
                <div className="bg-indigo-50 dark:bg-indigo-950/30 rounded-full p-2.5">
                  <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6 text-left">
                {chatHistory.map((msg) => (
                  <div key={msg.id}>
                    {msg.sender === "ai" ? (
                      /* AI Message */
                      <div className="flex items-start gap-3">
                        <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-full p-2.5 flex-shrink-0 mt-0.5">
                          <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div className="max-w-lg">
                          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-tl-md px-5 py-4">
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{msg.text}</p>
                          </div>
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 ml-1 font-medium">{msg.timestamp}</p>
                        </div>
                      </div>
                    ) : (
                      /* User Message */
                      <div className="flex items-start gap-3 justify-end">
                        <div className="max-w-lg">
                          <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-md px-5 py-4 shadow-sm">
                            <p className="text-sm leading-relaxed">{msg.text}</p>
                          </div>
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 text-right mr-1 font-medium">{msg.timestamp}</p>
                        </div>
                        <div className="bg-slate-100 dark:bg-slate-800 rounded-full p-2.5 flex-shrink-0 mt-0.5">
                          <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-full p-2.5 flex-shrink-0">
                      <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-tl-md px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Suggestions */}
              <div className="px-6 pb-4 flex flex-wrap gap-2.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer transition-all hover:border-indigo-200 dark:hover:border-indigo-900/40"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="px-6 py-5 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowVoiceModal(true)}
                    className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
                  >
                    <Mic className="w-5 h-5" />
                  </button>

                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message…"
                    className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-3.5 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-500/25 focus:border-indigo-300 dark:focus:border-indigo-600/30 transition-all font-medium"
                  />

                  <button
                    onClick={() => handleSend()}
                    className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors cursor-pointer shadow-sm shadow-indigo-600/20"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Input Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8 w-full max-w-md mx-4 border border-slate-200 dark:border-slate-800 theme-transition text-left animate-fadeIn">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-100 dark:bg-indigo-950/40 rounded-full p-3">
                <Mic className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Voice Input (Simulated)</h3>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium leading-relaxed">
              Select a pre-recorded voice snippet to send as a chat message:
            </p>

            <div className="space-y-3">
              {/* Hindi */}
              <button
                onClick={() => handleVoiceSend("मुझे बहुत तनाव महसूस हो रहा है")}
                className="w-full text-left bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-900/40 rounded-2xl p-5 transition-colors group cursor-pointer"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 group-hover:text-indigo-400">
                  Hindi
                </span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-1.5">
                  मुझे बहुत तनाव महसूस हो रहा है
                </p>
              </button>

              {/* English */}
              <button
                onClick={() => handleVoiceSend("I am feeling anxious")}
                className="w-full text-left bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-900/40 rounded-2xl p-5 transition-colors group cursor-pointer"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 group-hover:text-indigo-400">
                  English
                </span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-1.5">
                  I am feeling anxious
                </p>
              </button>
            </div>

            <button
              onClick={() => setShowVoiceModal(false)}
              className="mt-6 w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;