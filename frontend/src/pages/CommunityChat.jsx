import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';
import { Send, Users, User, Sparkles, Loader2, MessageSquare } from 'lucide-react';

const CommunityChat = () => {
    const { user } = useSelector((state) => state.auth);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [socket, setSocket] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        newSocket.emit('join_room', 'community');

        newSocket.on('receive_message', (message) => {
            setMessages((prev) => [...prev, message]);
        });

        return () => newSocket.close();
    }, []);

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!input.trim() || !socket) return;

        const messageData = {
            room: 'community',
            senderName: user.name,
            senderId: user._id,
            message: input,
            timestamp: new Date().toISOString(),
            role: user.role
        };

        socket.emit('send_message', messageData);
        setInput('');
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col animate-fade-in bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
            <div className="px-6 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/20">
                        <MessageSquare size={20} />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-slate-800">Community Chat</h1>
                        <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Live Now
                        </p>
                    </div>
                </div>
                <Users size={20} className="text-slate-400" />
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <MessageSquare size={48} className="mb-4 opacity-20" />
                        <p className="text-sm font-medium">Start a conversation with the community!</p>
                    </div>
                ) : (
                    messages.map((m, i) => {
                        const isOwnMessage = m.senderId === user._id;
                        return (
                            <div key={i} className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex gap-3 max-w-[80%] ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${isOwnMessage
                                            ? 'bg-blue-600 border-blue-100 text-white'
                                            : (m.role === 'admin' ? 'bg-indigo-600 border-indigo-100 text-white' : 'bg-green-600 border-green-100 text-white')
                                        }`}>
                                        <User size={16} />
                                    </div>
                                    <div>
                                        <div className={`text-[10px] font-bold mb-1 px-1 ${isOwnMessage ? 'text-right text-blue-600' : 'text-slate-500'}`}>
                                            {m.senderName} {m.role === 'admin' && <span className="text-[9px] bg-indigo-100 text-indigo-700 px-1 rounded ml-1">ADMIN</span>}
                                        </div>
                                        <div className={`p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${isOwnMessage
                                                ? 'bg-blue-600 text-white rounded-tr-none'
                                                : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                                            }`}>
                                            {m.message}
                                        </div>
                                        <div className={`text-[9px] mt-1 px-1 text-slate-400 ${isOwnMessage ? 'text-right' : ''}`}>
                                            {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-6 bg-white border-t border-slate-100">
                <div className="relative flex items-center bg-slate-100 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message to the community..."
                        className="flex-1 bg-transparent px-4 py-2 outline-none text-slate-700"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className={`p-3 rounded-xl transition-all ${!input.trim()
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20'
                            }`}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CommunityChat;
