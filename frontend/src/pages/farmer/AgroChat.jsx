import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';

const AgroChat = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I am Agrobot, your AI farming assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, loading]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/chat/message', {
                message: input,
                history: messages.map(m => ({
                    role: m.role === 'assistant' ? 'model' : 'user',
                    parts: [{ text: m.content }]
                }))
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
        } catch (err) {
            console.error(err);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 h-[calc(100vh-100px)] flex flex-col animate-fade-in">
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-600 text-white rounded-2xl shadow-lg shadow-green-500/20">
                        <Bot size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Agrobot AI</h1>
                        <p className="text-sm text-green-600 font-medium flex items-center gap-1">
                            <Sparkles size={12} /> Always Online
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${m.role === 'user' ? 'bg-blue-600 border-blue-100 text-white' : 'bg-green-600 border-green-100 text-white'
                                    }`}>
                                    {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                </div>
                                <div className={`p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${m.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                                    }`}>
                                    {m.content}
                                </div>
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="flex justify-start">
                            <div className="flex gap-3 items-center text-slate-400">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center animate-pulse">
                                    <Bot size={16} className="text-green-600" />
                                </div>
                                <Loader2 size={20} className="animate-spin" />
                                <span className="text-xs font-medium">Assistant is thinking...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendMessage} className="p-6 bg-white border-t border-slate-100">
                    <div className="relative flex items-center bg-slate-100 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-green-500/50 transition-all">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask me something about farming, crops, or weather..."
                            className="flex-1 bg-transparent px-4 py-2 outline-none text-slate-700"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || loading}
                            className={`p-3 rounded-xl transition-all ${!input.trim() || loading
                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                : 'bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-500/20 hover:scale-105 active:scale-95'
                                }`}
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AgroChat;
