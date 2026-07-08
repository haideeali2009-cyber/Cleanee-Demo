import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, User, ArrowUpRight } from 'lucide-react';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export default function Chatbot({ isOpen, onClose, onOpen }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'Hi there! Welcome to Cleanee. 🌸 I am your Virtual Cleaning Assistant. How can I help make your space shine today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const quickQuestions = [
    'What services do you offer?',
    'Are your cleaners background checked?',
    'What is your 24hr guarantee?',
    'How do I book online?'
  ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate smart responses based on keywords
    setTimeout(() => {
      let aiResponseText = "Thanks for asking! We would love to clean your property. You can use our Interactive Booking Page below to get an exact real-time quote and schedule in under 60 seconds.";
      const query = textToSend.toLowerCase();

      if (query.includes('service') || query.includes('offer') || query.includes('what do you do')) {
        aiResponseText = "We offer 16 customized services including Residential, deep cleans, Airbnb turnovers, commercial/office, carpet cleaning, window cleaning, pressure washing, move-in/out, and disinfection spraying. Check our Services tab to view them all!";
      } else if (query.includes('background') || query.includes('check') || query.includes('police') || query.includes('trust') || query.includes('insure') || query.includes('safe')) {
        aiResponseText = "Absolute security is our priority. 100% of Cleanee cleaners undergo strict state-wide background checks, direct employment references validation, and rigorous training. Cleanee is also fully bonded with a $2M liability policy.";
      } else if (query.includes('guarantee') || query.includes('refund') || query.includes('satisfy') || query.includes('not happy')) {
        aiResponseText = "We back every service with our 100% Spotless Satisfaction Guarantee. If you are not completely satisfied with any area, notify us within 24 hours, and we will send a team to reclean it completely free of charge!";
      } else if (query.includes('book') || query.includes('schedule') || query.includes('hire') || query.includes('online')) {
        aiResponseText = "Booking is simple! Scroll to our 7-Step Interactive Booking Page, select your desired clean, add custom extras, pick a date/time window, and provide your details. You will receive an instant email receipt.";
      } else if (query.includes('price') || query.includes('cost') || query.includes('how much')) {
        aiResponseText = "Our pricing starts at $99 for basic apartment cleaning and $179 for standard family homes. For a fully customized estimate, check our Interactive Booking Page to see an instant real-time quote based on your home size!";
      }

      const aiMsg: Message = {
        sender: 'ai',
        text: aiResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Sticky Chat Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={onOpen}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 cursor-pointer hover:shadow-teal-500/20 group"
            aria-label="Open live chat"
          >
            <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Actual Chat Window Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[380px] h-[500px] bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white p-4.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm flex items-center gap-1">
                    <span>Cleanee Assistant</span>
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300 animate-pulse" />
                  </h4>
                  <span className="text-[10px] opacity-90 font-bold block flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    <span>Agent Online</span>
                  </span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Log Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50 dark:bg-gray-950/20 custom-scrollbar">
              {messages.map((msg, index) => {
                const isAi = msg.sender === 'ai';
                return (
                  <div key={index} className={`flex gap-2.5 items-start ${isAi ? '' : 'flex-row-reverse'}`}>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isAi ? 'bg-teal-500/10 text-[#2EC4B6]' : 'bg-sky-500/10 text-[#00A8E8]'}`}>
                      {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    
                    <div className="space-y-1 max-w-[75%]">
                      <div className={`p-3 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed shadow-sm ${
                        isAi 
                          ? 'bg-white dark:bg-gray-850 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-800 rounded-tl-none' 
                          : 'bg-[#2EC4B6] text-white rounded-tr-none'
                      }`}>
                        {msg.text}
                      </div>
                      <span className={`text-[9px] text-gray-400 block ${isAi ? 'text-left' : 'text-right'}`}>
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-2.5 items-start">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-[#2EC4B6] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 animate-bounce" />
                  </div>
                  <div className="bg-white dark:bg-gray-850 border border-gray-100 dark:border-gray-800 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions suggestion row */}
            {messages.length === 1 && (
              <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block pl-1.5">Quick Consultation</span>
                <div className="flex flex-wrap gap-1.5">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSendMessage(q)}
                      className="px-2.5 py-1.5 bg-gray-50 hover:bg-teal-500/5 dark:bg-gray-850 border border-gray-150 dark:border-gray-800 hover:border-teal-500/30 text-gray-600 dark:text-gray-300 text-[10px] font-bold rounded-xl transition-all flex items-center gap-0.5 cursor-pointer text-left"
                    >
                      <span>{q}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#2EC4B6]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form footer */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Type a message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-850 dark:text-white text-xs focus:outline-none focus:ring-1.5 focus:ring-[#2EC4B6]"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className={`p-2.5 rounded-xl text-white transition-all cursor-pointer ${
                  inputText.trim() 
                    ? 'bg-[#2EC4B6] shadow-md shadow-teal-500/10 hover:opacity-95' 
                    : 'bg-gray-150 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                }`}
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
