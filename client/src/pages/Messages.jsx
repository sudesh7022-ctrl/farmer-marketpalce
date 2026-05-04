import React, { useState, useEffect } from 'react';
import { getChatConversations, getChatMessages } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { User, Send, MessageCircle, Clock, ChevronRight } from 'lucide-react';

const Messages = () => {
  const { user } = useAuth();
  const { socket, setUnreadCount } = useChat();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const data = await getChatConversations();
        setConversations(data);
      } catch (err) {
        console.error("Error fetching conversations", err);
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
    setUnreadCount(0);
  }, []);

  useEffect(() => {
    if (activeConversation) {
      const fetchMessages = async () => {
        try {
          const data = await getChatMessages(activeConversation.id);
          setMessages(data);
          if (socket) {
            socket.emit('join_conversation', activeConversation.id);
          }
        } catch (err) {
          console.error("Error fetching messages", err);
        }
      };
      fetchMessages();
    }
  }, [activeConversation, socket]);

  useEffect(() => {
    if (socket) {
      const handleNewMessage = (msg) => {
        if (activeConversation && msg.conversationId === activeConversation.id) {
          setMessages((prev) => [...prev, msg]);
        }
        // Also update the conversation list to show the latest message
        setConversations((prev) => prev.map(c => 
          c.id === msg.conversationId ? { ...c, messages: [msg] } : c
        ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));
      };

      socket.on('new_message', handleNewMessage);
      return () => socket.off('new_message', handleNewMessage);
    }
  }, [socket, activeConversation]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket || !activeConversation) return;

    socket.emit('send_message', {
      conversationId: activeConversation.id,
      senderId: user.id,
      content: newMessage
    });

    setNewMessage('');
  };

  if (loading) return <div className="pt-32 text-center">Loading chats...</div>;

  return (
    <div className="pt-24 pb-20 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6 flex h-[70vh] gap-6">
        {/* Sidebar */}
        <div className="w-1/3 bg-surface-container rounded-[40px] border border-outline-variant overflow-hidden flex flex-col">
          <div className="p-6 border-b border-outline-variant">
            <h2 className="text-2xl font-black text-primary font-headline">Messages</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="p-10 text-center opacity-40">
                <MessageCircle size={48} className="mx-auto mb-4" />
                <p className="font-bold">No conversations yet</p>
              </div>
            ) : (
              conversations.map((conv) => {
                const participant = conv.participants.find(p => p.id !== user.id);
                return (
                  <button 
                    key={conv.id}
                    onClick={() => setActiveConversation(conv)}
                    className={`w-full p-6 flex items-center gap-4 transition-all border-b border-outline-variant/30 ${activeConversation?.id === conv.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-surface-container-high'}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center font-black text-primary">
                      {participant?.name?.[0] || 'U'}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-black text-primary">{participant?.name}</span>
                        <span className="text-[10px] text-on-surface-variant font-bold opacity-50">
                          {conv.messages[0] ? new Date(conv.messages[0].createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant line-clamp-1 opacity-70">
                        {conv.messages[0]?.content || 'Start a conversation'}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-on-surface-variant opacity-30" />
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 bg-surface-container rounded-[40px] border border-outline-variant flex flex-col overflow-hidden">
          {activeConversation ? (
            <>
              <div className="p-6 border-b border-outline-variant flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-black text-primary text-xl">
                  {activeConversation.participants.find(p => p.id !== user.id)?.name?.[0]}
                </div>
                <div>
                  <h3 className="font-black text-primary">{activeConversation.participants.find(p => p.id !== user.id)?.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-black uppercase text-secondary tracking-widest">Active Now</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-surface-container-low/50">
                {messages.map((msg, i) => (
                  <div key={msg.id || i} className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] group`}>
                      <div className={`p-4 rounded-3xl text-sm font-medium shadow-sm transition-all ${
                        msg.senderId === user.id 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'bg-surface-container-highest text-primary rounded-tl-none border border-outline-variant/30'
                      }`}>
                        {msg.content}
                      </div>
                      <div className={`text-[9px] mt-2 font-black uppercase text-on-surface-variant opacity-40 flex items-center gap-1 ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
                        <Clock size={10} /> {new Date(msg.createdAt).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-6 bg-surface-container border-t border-outline-variant flex gap-4">
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="flex-1 bg-surface-container-low border border-outline-variant rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-primary outline-none shadow-inner"
                />
                <button 
                  type="submit" 
                  className="bg-primary text-white p-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20"
                >
                  <Send size={24} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
              <div className="w-24 h-24 bg-primary/5 rounded-[40px] flex items-center justify-center text-primary mb-6 animate-bounce">
                <MessageCircle size={48} />
              </div>
              <h3 className="text-2xl font-black text-primary font-headline mb-2">Your Conversations</h3>
              <p className="text-on-surface-variant opacity-60 max-w-xs">Select a farmer or consumer from the sidebar to start a live discussion.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
