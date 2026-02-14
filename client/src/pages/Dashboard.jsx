import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import JournalEntry from '../components/JournalEntry';
import MoodTracker from '../components/MoodTracker';
import StressAlert from '../components/StressAlert';
import Suggestions from '../components/Suggestions';
import DailyQuote from '../components/DailyQuote';
import StreakTracker from '../components/StreakTracker';

const Dashboard = () => {
    const [entries, setEntries] = useState([]);
    const [moodData, setMoodData] = useState({ dates: [], moods: [] });
    const [latestSuggestion, setLatestSuggestion] = useState('');
    const [currentEmotion, setCurrentEmotion] = useState('');

    const fetchEntries = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:8000/entries', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEntries(res.data);

            // Process for chart
            const dates = res.data.map(e => new Date(e.created_at).toLocaleDateString()).slice(0, 7).reverse();
            const moods = res.data.map(e => e.mood_score).slice(0, 7).reverse();
            const rawDates = res.data.map(e => e.created_at);
            setMoodData({ dates, moods, rawDates });

            // Update latest suggestion
            if (res.data.length > 0) {
                setLatestSuggestion(res.data[0].suggestion);
                setCurrentEmotion(res.data[0].emotion);
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    const handleEntryAdded = (newEntry) => {
        setEntries([newEntry, ...entries]);
        const newDates = [newEntry.created_at, ...moodData.rawDates || []];
        setMoodData(prev => ({ ...prev, rawDates: newDates })); // Update streak immediately
        setLatestSuggestion(newEntry.suggestion);
        setCurrentEmotion(newEntry.emotion);
        fetchEntries();
    };

    const [showResults, setShowResults] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 animate-gradient bg-[length:400%_400%] pt-24 px-6 md:px-12 pb-10 relative overflow-hidden">

            {/* Floating Background Blobs */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

            <StreakTracker dates={moodData.rawDates} />

            {/* WELCOME SECTION */}
            <div className="max-w-4xl mx-auto text-center mb-10 relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4"
                >
                    Welcome to your safe space.
                </motion.h1>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <p className="text-xl text-gray-500 mb-4">How are you feeling right now?</p>
                    <DailyQuote />
                </motion.div>
            </div>

            {/* JOURNAL INPUT */}
            <div className="max-w-3xl mx-auto mb-16 relative z-10">
                <JournalEntry onEntryAdded={(entry) => {
                    handleEntryAdded(entry);
                    setShowResults(true);
                    setTimeout(() => {
                        document.getElementById('analysis-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 500);
                }} />
            </div>

            {/* ANALYTICS & RESULTS SECTION */}
            {(entries.length > 0 || showResults) && (
                <motion.div
                    id="analysis-section"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-200/50 pt-16 relative z-10"
                >
                    {/* Left: Recent Activity */}
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                                📊 Your Mood Analysis
                            </h2>
                            <StressAlert emotion={currentEmotion} />

                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-600">Recent Entries</h3>
                                {entries.slice(0, 5).map((entry) => (
                                    <motion.div
                                        key={entry.id}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        className="glass p-5 border-l-4 border-blue-400 hover:scale-[1.01] transition-transform"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-sm text-gray-400">{new Date(entry.created_at).toLocaleString()}</span>
                                            <div className="flex gap-2">
                                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">Mood: {entry.mood_score}/10</span>
                                                {entry.emotion && <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full font-medium capitalize">{entry.emotion}</span>}
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">{entry.content}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Insights & Toolkit */}
                    <div className="md:col-span-1 space-y-8">
                        <div className="glass p-2">
                            <MoodTracker data={moodData} />
                        </div>

                        {/* Mindfulness Toolkit */}
                        <div className="glass p-6 bg-gradient-to-br from-indigo-50 to-blue-50">
                            <h3 className="text-lg font-bold text-indigo-800 mb-4">🧘 Mindfulness Toolkit</h3>
                            <div className="space-y-3">
                                <button onClick={() => window.open('https://www.youtube.com/watch?v=inpok4MKVLM', '_blank')} className="w-full flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-left text-gray-700 hover:text-indigo-600">
                                    <span className="text-2xl">💨</span>
                                    <div>
                                        <div className="font-semibold text-sm">Quick Breathe</div>
                                        <div className="text-xs text-gray-400">1 min reset</div>
                                    </div>
                                </button>
                                <button onClick={() => window.open('https://www.youtube.com/watch?v=jfKfPfyJRdk', '_blank')} className="w-full flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-left text-gray-700 hover:text-indigo-600">
                                    <span className="text-2xl">🎧</span>
                                    <div>
                                        <div className="font-semibold text-sm">Lofi Radio</div>
                                        <div className="text-xs text-gray-400">Focus music</div>
                                    </div>
                                </button>
                                <button onClick={() => alert("5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.")} className="w-full flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-left text-gray-700 hover:text-indigo-600">
                                    <span className="text-2xl">🌍</span>
                                    <div>
                                        <div className="font-semibold text-sm">Grounding</div>
                                        <div className="text-xs text-gray-400">5-4-3-2-1 Technique</div>
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div className="sticky top-24">
                            <Suggestions suggestion={latestSuggestion} emotion={currentEmotion} />
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default Dashboard;
