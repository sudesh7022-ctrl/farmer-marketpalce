import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { getChatMessages, createOrGetConversation } from '../../services/api';
import { Send, X, User, MessageCircle } from 'lucide-react';

const ChatWindow = ({ participantId, participantName, onClose }) => {
  const { socket } = useChat();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversationId, setConversationId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const initChat = async () => {
      try {
        const conv = await createOrGetConversation(participantId);
        setConversationId(conv.id);
        
        const history = await getChatMessages(conv.id);
        setMessages(history);

        if (socket) {
          socket.emit('join_conversation', conv.id);
        }
      } catch (err) {
        console.error("Error initializing chat", err);
      }
    };

    initChat();
  }, [participantId, socket]);

  useEffect(() => {
    if (socket) {
      const handleNewMessage = (msg) => {
        if (msg.conversationId === conversationId) {
          setMessages((prev) => [...prev, msg]);
        }
      };

      socket.on('new_message', handleNewMessage);
      return () => socket.off('new_message', handleNewMessage);
    }
  }, [socket, conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket || !conversationId) return;

    socket.emit('send_message', {
      conversationId,
      senderId: user.id,
      content: newMessage
    });

    setNewMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-surface-container rounded-[32px] shadow-2xl border border-outline-variant flex flex-col overflow-hidden z-50 animate-in fade-in slide-in-from-bottom-10 duration-300">
      {/* Header */}
      <div className="p-4 bg-primary text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <User size={20} />
          </div>
          <div>
            <h4 className="font-black text-sm">{participantName}</h4>
            <span className="text-[10px] opacity-80 uppercase font-bold tracking-widest">Farmer</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-container-low">
        {messages.map((msg, i) => (
          <div 
            key={msg.id || i} 
            className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium ${
                msg.senderId === user.id 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-surface-container-high text-primary rounded-tl-none border border-outline-variant/30'
              }`}
            >
              {msg.content}
              <div className={`text-[9px] mt-1 opacity-50 ${msg.senderId === user.id ? 'text-right' : 'text-left'}`}>
                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 bg-surface-container border-t border-outline-variant/30 flex gap-2">
        <input 
          type="text" 
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-surface-container-low border border-outline-variant rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
        />
        <button 
          type="submit" 
          className="p-2 bg-primary text-white rounded-full hover:scale-110 active:scale-95 transition-all shadow-lg"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
