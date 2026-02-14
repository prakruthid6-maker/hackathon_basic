import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const JournalEntry = ({ onEntryAdded }) => {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [lastResponse, setLastResponse] = useState(null);

    const templates = [
        { label: "Free Write", text: "" },
        { label: "Academic Stress", text: "I'm feeling overwhelmed by my classes because..." },
        { label: "Daily Highs & Lows", text: "The best part of today was... but I struggled with..." },
        { label: "Gratitude", text: "Today I am thankful for..." },
        { label: "Vent Box", text: "I just need to let out that..." },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        setLastResponse(null); // Reset previous response while loading
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:8000/entries', { content }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setContent('');

            // Parse the response to show the chat message
            let botMsg = "Thank you for sharing.";
            if (res.data.suggestion) {
                try {
                    // It might be double encoded or just string, handle carefully
                    let parsed = res.data.suggestion;
                    if (typeof parsed === 'string') {
                        try { parsed = JSON.parse(parsed); } catch (e) { }
                    }
                    if (parsed.bot_response) {
                        botMsg = parsed.bot_response;
                    }
                } catch (e) { /* ignore */ }
            }

            setLastResponse(botMsg);
            onEntryAdded(res.data);
        } catch (err) {
            console.error(err);
            alert('Failed to save entry');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-3xl mx-auto mb-8 relative z-20"
        >
            {/* Interactive AI Response Bubble (Shown After Submission) */}
            {lastResponse && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="mb-6 flex gap-4 items-start justify-center"
                >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg shrink-0">
                        AI
                    </div>
                    <div className="glass p-4 rounded-tl-none bg-white/90 text-gray-800 shadow-md max-w-lg">
                        <p className="italic">"{lastResponse}"</p>
                        <p className="text-xs text-gray-500 mt-2 text-right">Scroll down for full analysis ↓</p>
                    </div>
                </motion.div>
            )}

            {/* Template Chips */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide justify-center">
                {templates.map((t, i) => (
                    <button
                        key={i}
                        type="button"
                        onClick={() => setContent(t.text)}
                        className="whitespace-nowrap px-4 py-2 rounded-full bg-white/60 hover:bg-white border border-white hover:border-purple-300 text-sm text-gray-600 hover:text-purple-600 transition-all shadow-sm backdrop-blur-sm"
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            <div className="glass p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">How are you feeling today?</h2>
                <form onSubmit={handleSubmit}>
                    <textarea
                        className="input-field h-40 resize-none mb-4 bg-transparent focus:bg-white/50 transition-colors"
                        placeholder="Select a template above or start typing..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400">{content.length} chars</span>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary flex items-center gap-2"
                        >
                            {loading ? 'Analyzing...' : 'Save Entry'}
                        </button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
};

export default JournalEntry;
