import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    MessageSquare,
    ThumbsUp,
    MessageCircle,
    Plus,
    User,
    Users,
    Clock,
    Tag,
    Send,
    ChevronDown,
    X,
    HelpCircle,
    Info,
    CheckCircle2,
    Image as ImageIcon,
    Trash2
} from 'lucide-react';

const CommunityHub = () => {
    const { user } = useSelector((state) => state.auth);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newPost, setNewPost] = useState({ title: '', content: '', category: 'question' });
    const [selectedImages, setSelectedImages] = useState([]);
    const [expandedPost, setExpandedPost] = useState(null);
    const [commentInput, setCommentInput] = useState('');
    const commentsEndRef = useRef(null);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/community/posts');
            setPosts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const formData = new FormData();
            formData.append('title', newPost.title);
            formData.append('content', newPost.content);
            formData.append('category', newPost.category);
            
            selectedImages.forEach(image => {
                formData.append('images', image);
            });

            await axios.post('http://localhost:5000/api/community/post', formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setShowCreateModal(false);
            setNewPost({ title: '', content: '', category: 'question' });
            setSelectedImages([]);
            toast.success('Post created successfully!');
            fetchPosts();
        } catch (err) {
            toast.error(err.response?.data?.msg || "Post failed");
        }
    };

    const handleLike = async (postId) => {
        try {
            const token = localStorage.getItem('token');
            await axios.post(`http://localhost:5000/api/community/post/${postId}/like`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            // Update posts without full reload
            const res = await axios.get('http://localhost:5000/api/community/posts');
            setPosts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e, postId) => {
        e.preventDefault();
        if (!commentInput.trim()) return;
        try {
            const token = localStorage.getItem('token');
            await axios.post(`http://localhost:5000/api/community/post/${postId}/comment`, { content: commentInput }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCommentInput('');
            
            // Fetch posts without full reload
            const res = await axios.get('http://localhost:5000/api/community/posts');
            setPosts(res.data);
            
            // Scroll to bottom of comments container
            setTimeout(() => {
                if (commentsEndRef.current?.parentElement) {
                    commentsEndRef.current.parentElement.scrollTop = commentsEndRef.current.parentElement.scrollHeight;
                }
            }, 100);
        } catch (err) {
            console.error(err);
        }
    };

    const getCategoryStyles = (cat) => {
        switch (cat) {
            case 'question': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'tip': return 'bg-green-100 text-green-700 border-green-200';
            case 'news': return 'bg-amber-100 text-amber-700 border-amber-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
                        <div className="p-2 bg-green-600 rounded-xl text-white shadow-lg shadow-green-500/20">
                            <Users size={24} />
                        </div>
                        AgriBot Community
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium italic">Ask questions, share tips, and grow together.</p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-green-500/30 transition-all hover:scale-105 active:scale-95"
                >
                    <Plus size={20} /> New Post
                </button>
            </div>

            {/* Posts List */}
            {loading ? (
                <div className="text-center py-20 px-8 bg-white rounded-3xl border border-slate-100 italic text-slate-400">
                    Loading the latest farm discussions...
                </div>
            ) : posts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                    <MessageSquare size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-500 font-bold">No posts yet. Be the first to start a conversation!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {posts.map((post) => {
                        const isOwnPost = post.authorId === user?._id;
                        return (
                        <div key={post._id}>
                            <div className={`${isOwnPost ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-100'} rounded-3xl border shadow-sm overflow-hidden hover:border-green-200 transition-colors w-full`}>
                            <div className="p-8 space-y-4">
                                {/* Post Metadata */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-md ${post.authorRole === 'admin' ? 'bg-indigo-600' : isOwnPost ? 'bg-blue-600' : 'bg-green-600'}`}>
                                            {post.authorName?.[0] || 'U'}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-800 flex items-center gap-2">
                                                {post.authorName} {isOwnPost && <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">You</span>}
                                                {post.authorRole === 'admin' && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Admin</span>}
                                            </p>
                                            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-bold uppercase tracking-widest">
                                                <Clock size={10} /> {new Date(post.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${getCategoryStyles(post.category)}`}>
                                        {post.category}
                                    </span>
                                </div>

                                {/* Post content */}
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800 mb-2 leading-tight">{post.title}</h2>
                                    <p className="text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">{post.content}</p>
                                    
                                    {/* Post Images */}
                                    {post.images && post.images.length > 0 && (
                                        <div className={`grid gap-3 mt-4 ${post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                                            {post.images.map((img, idx) => (
                                                <img 
                                                    key={idx} 
                                                    src={img} 
                                                    alt={`Post image ${idx + 1}`}
                                                    className="w-full h-64 object-cover rounded-2xl border-2 border-slate-100 hover:border-green-300 transition-all cursor-pointer"
                                                    onClick={() => window.open(img, '_blank')}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="pt-4 flex items-center gap-6 border-t border-slate-50">
                                    <button
                                        onClick={() => handleLike(post._id)}
                                        className={`flex items-center gap-2 text-sm font-bold transition-colors ${post.likes.includes(user?._id) ? 'text-green-600' : 'text-slate-400 hover:text-green-600'}`}
                                    >
                                        <ThumbsUp size={18} className={post.likes.includes(user?._id) ? 'fill-green-600' : ''} /> {post.likes.length}
                                    </button>
                                    <button
                                        onClick={() => setExpandedPost(expandedPost === post._id ? null : post._id)}
                                        className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-green-600 transition-colors"
                                    >
                                        <MessageCircle size={18} /> {post.comments.length} Comments
                                    </button>
                                </div>
                            </div>

                            {/* Comments Section */}
                            {expandedPost === post._id && (
                                <div className="bg-slate-50/50 border-t border-slate-100 p-8 space-y-6">
                                    <div className="space-y-4 max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
                                        {post.comments.map((comment, idx) => {
                                            const isOwnComment = comment.authorId === user?._id;
                                            return (
                                            <div key={idx} className={`flex gap-3 ${isOwnComment ? 'justify-end' : 'justify-start'}`}>
                                                {!isOwnComment && (
                                                    <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm">
                                                        {comment.authorName?.[0] || 'U'}
                                                    </div>
                                                )}
                                                <div className={`max-w-[70%] ${isOwnComment ? 'bg-blue-500 text-white' : 'bg-white'} p-3 rounded-2xl shadow-sm border ${isOwnComment ? 'border-blue-600' : 'border-slate-100'}`}>
                                                    <div className="mb-1">
                                                        <span className={`text-[11px] font-black ${isOwnComment ? 'text-blue-100' : 'text-slate-800'}`}>
                                                            {isOwnComment ? 'You' : comment.authorName}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-end gap-2 justify-between">
                                                        <p className={`text-sm font-medium leading-relaxed flex-1 ${isOwnComment ? 'text-white' : 'text-slate-600'}`}>
                                                            {comment.content}
                                                        </p>
                                                        <span className={`text-[9px] font-bold whitespace-nowrap self-end ${isOwnComment ? 'text-blue-200' : 'text-slate-400'}`}>
                                                            {new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                </div>
                                                {isOwnComment && (
                                                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center font-bold text-white text-xs shadow-sm">
                                                        {comment.authorName?.[0] || 'U'}
                                                    </div>
                                                )}
                                            </div>
                                        );})}
                                        <div ref={commentsEndRef} />
                                    </div>

                                    {/* Comment input */}
                                    <form onSubmit={(e) => handleComment(e, post._id)} className="flex gap-3 pt-4">
                                        <input
                                            type="text"
                                            placeholder="Write an answer or comment..."
                                            className="flex-1 bg-white border border-slate-200 rounded-2xl px-5 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                                            value={commentInput}
                                            onChange={(e) => setCommentInput(e.target.value)}
                                        />
                                        <button
                                            type="submit"
                                            disabled={!commentInput.trim()}
                                            className="bg-green-600 text-white p-3 rounded-2xl shadow-lg shadow-green-500/20 disabled:bg-slate-200 disabled:shadow-none transition-all active:scale-95"
                                        >
                                            <Send size={18} />
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>
                        </div>
                    );})}
                </div>
            )}

            {/* Create Post Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-100 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up border border-white/20 my-8">
                        <div className="p-4 bg-green-600 text-white flex justify-between items-center">
                            <h2 className="text-lg font-black flex items-center gap-2">
                                <Plus size={20} /> Create Post
                            </h2>
                            <button onClick={() => setShowCreateModal(false)} className="hover:rotate-90 transition-transform duration-300">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleCreatePost} className="p-6 space-y-4 max-h-[calc(100vh-12rem)] overflow-y-auto">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                                    <Tag size={12} className="text-green-600" /> Title
                                </label>
                                <input
                                    required
                                    type="text"
                                    className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-green-500 focus:bg-white transition-all text-slate-800 font-medium placeholder:font-normal outline-none text-sm"
                                    placeholder="What's on your mind?"
                                    value={newPost.title}
                                    onChange={e => setNewPost({ ...newPost, title: e.target.value })}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                                    <HelpCircle size={12} className="text-indigo-600" /> Category
                                </label>
                                <select
                                    className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-green-500 focus:bg-white transition-all text-slate-800 font-medium outline-none cursor-pointer text-sm"
                                    value={newPost.category}
                                    onChange={e => setNewPost({ ...newPost, category: e.target.value })}
                                >
                                    <option value="question">❓ Question</option>
                                    <option value="tip">💡 Farming Tip</option>
                                    <option value="news">📰 Local News</option>
                                    <option value="help">🆘 Need Help</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                                    <Info size={12} className="text-amber-600" /> Content
                                </label>
                                <textarea
                                    required
                                    className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl h-28 focus:border-green-500 focus:bg-white transition-all text-slate-800 font-medium placeholder:font-normal outline-none resize-none text-sm"
                                    placeholder="Share your thoughts..."
                                    value={newPost.content}
                                    onChange={e => setNewPost({ ...newPost, content: e.target.value })}
                                ></textarea>
                            </div>

                            {/* Image Upload */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                                    <ImageIcon size={12} className="text-purple-600" /> Images (Optional, max 5)
                                </label>
                                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-green-400 transition-all">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files).slice(0, 5);
                                            setSelectedImages(files);
                                        }}
                                        className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-green-100 file:text-green-700 hover:file:bg-green-200 cursor-pointer"
                                    />
                                    {selectedImages.length > 0 && (
                                        <div className="mt-3 grid grid-cols-5 gap-2">
                                            {selectedImages.map((file, idx) => (
                                                <div key={idx} className="relative group">
                                                    <img 
                                                        src={URL.createObjectURL(file)} 
                                                        alt={`Preview ${idx + 1}`}
                                                        className="w-full h-16 object-cover rounded-lg border-2 border-slate-200"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedImages(selectedImages.filter((_, i) => i !== idx))}
                                                        className="absolute -top-1 -right-1 bg-red-500 text-white p-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <Trash2 size={10} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-green-500/30 transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2 text-sm">
                                <CheckCircle2 size={18} /> Post to Community
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CommunityHub;
