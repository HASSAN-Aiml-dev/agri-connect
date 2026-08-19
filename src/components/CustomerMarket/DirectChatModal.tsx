import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MapPin, Leaf, Sparkles, MessageSquare, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { User } from '../../types';

export const DirectChatModal: React.FC = () => {
  const { 
    activeChatFarmer, 
    setActiveChatFarmer, 
    chatMessages, 
    sendChatMessage, 
    currentUser,
    showNotification 
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');

  if (!activeChatFarmer) return null;

  const farmer = activeChatFarmer;

  // Filter messages between current user and this farmer
  const threadMessages = chatMessages.filter(
    (m) =>
      (m.senderId === currentUser.id && m.receiverId === farmer.id) ||
      (m.senderId === farmer.id && m.receiverId === currentUser.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    sendChatMessage(farmer.id, inputMessage.trim());
    setInputMessage('');

    // Simulate friendly farmer reply after 1.5 seconds
    setTimeout(() => {
      sendChatMessage(
        currentUser.id,
        `Namaste ${currentUser.name}! Thank you for reaching out to ${farmer.farmDetails?.farmName || 'our farm'}. We are preparing the freshest batch with zero chemical preservatives!`,
      );
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1, y: 0 }}
          className="bg-white rounded-[32px] shadow-2xl border border-[#E5E2D9] w-full max-w-lg overflow-hidden flex flex-col h-[560px]"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1B2A16] to-[#2D332A] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <img
                src={farmer.avatar}
                alt={farmer.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-[#D4A373]"
              />
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>{farmer.name}</span>
                  <span className="w-2 h-2 rounded-full bg-[#D4A373] animate-pulse" />
                </h3>
                <p className="text-[11px] text-[#E5E2D9]">
                  {farmer.farmDetails?.farmName || farmer.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${farmer.phone}`}
                onClick={(e) => {
                  e.preventDefault();
                  showNotification(`Calling farmer ${farmer.name} directly at ${farmer.phone}`);
                }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5E2D9] transition cursor-pointer"
                title="Call Farmer"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setActiveChatFarmer(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5E2D9] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="p-4 overflow-y-auto flex-1 space-y-3 bg-[#F9F7F2]">
            <div className="text-center py-2">
              <span className="text-[10px] uppercase font-bold text-[#7C7A74] bg-[#F5F5F0] border border-[#E5E2D9] px-3 py-1 rounded-full">
                Direct grower conversation • Zero middleman agents
              </span>
            </div>

            {threadMessages.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <p className="text-xs font-semibold text-[#7C7A74]">
                  Ask {farmer.name} about harvest timings, organic practices, or custom bulk crates!
                </p>
              </div>
            ) : (
              threadMessages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-[20px] px-4 py-2.5 text-xs shadow-sm ${
                        isMe
                          ? 'bg-[#4A6741] text-white rounded-br-none'
                          : 'bg-white text-[#2D332A] border border-[#E5E2D9] rounded-bl-none'
                      }`}
                    >
                      {msg.productTitle && (
                        <p className={`text-[10px] font-bold mb-1 ${isMe ? 'text-[#E5E2D9]' : 'text-[#4A6741]'}`}>
                          Regarding: {msg.productTitle}
                        </p>
                      )}
                      <p className="leading-relaxed">{msg.message}</p>
                      <p className={`text-[9px] mt-1 text-right ${isMe ? 'text-[#E5E2D9]' : 'text-[#7C7A74]'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Message Input Footer */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#E5E2D9] flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Message ${farmer.name}...`}
              className="flex-1 px-4 py-2 rounded-full border border-[#E5E2D9] text-xs bg-[#F5F5F0] focus:bg-white focus:outline-none focus:border-[#4A6741] font-medium"
            />
            <button
              type="submit"
              className="bg-[#4A6741] hover:bg-[#3d5536] text-white p-2.5 rounded-full transition shadow-md shadow-[#4A674120] cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
