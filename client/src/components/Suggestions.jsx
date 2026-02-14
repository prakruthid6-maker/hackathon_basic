import { motion } from 'framer-motion';

const Suggestions = ({ suggestion, emotion }) => {
    if (!suggestion) return null;

    let content = "";
    let type = "general";
    let link = null;

    try {
        let parsed = suggestion;
        // Attempt to parse if string
        if (typeof suggestion === 'string') {
            try { parsed = JSON.parse(suggestion); } catch (e) { }
        }

        // Handle new structure: { bot_response: "...", recommendation: { type: "...", ... } }
        if (parsed.recommendation) {
            const rec = parsed.recommendation;
            content = rec.content || (typeof rec === 'string' ? rec : suggestion);
            type = rec.type || "general";
            link = rec.link;
        } else {
            // Old structure or direct object
            content = parsed.content || suggestion;
            type = parsed.type || "general";
            link = parsed.link;
        }
    } catch (e) {
        // Fallback
        content = suggestion;
    }

    return (
        <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="glass p-6 h-full flex flex-col justify-center items-start border-l-4 border-purple-400"
        >
            <h3 className="text-lg font-bold text-purple-700 mb-2">💡 AI Suggestion</h3>
            <p className="text-gray-700 italic">"{content}"</p>

            {/* Dynamic Content based on Type or Emotion */}
            {(type === 'breathing' || emotion === 'stress' || emotion === 'anxiety') && (
                <div className="mt-4 w-full">
                    <h4 className="font-semibold text-sm text-gray-500 mb-2">Recommended: 4-7-8 Breathing</h4>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden relative">
                        <div className="bg-blue-600 h-2.5 rounded-full animate-[ping_4s_ease-in-out_infinite]" style={{ width: '100%' }}></div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Inhale (4s) - Hold (7s) - Exhale (8s)</p>
                    {link && <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 mt-1 block hover:underline">Watch Guide</a>}
                </div>
            )}

            {type === 'music' && link && (
                <div className="mt-4">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-500 hover:underline p-2 bg-blue-50 rounded-lg border border-blue-100 transition-colors hover:bg-blue-100">
                        🎵 Listen to Playlist
                    </a>
                </div>
            )}

            {(emotion === 'sad' && type !== 'music') && (
                <div className="mt-4">
                    <a href="https://www.youtube.com/watch?v=lFcSrYw-ARY" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                        🎵 Listen to Uplifting Music
                    </a>
                </div>
            )}

            {type === 'counselor' && (
                <div className="mt-4">
                    <a href="/help" className="text-red-500 hover:underline font-semibold flex items-center gap-1">
                        ⚠️ Please visit the Help Center
                    </a>
                </div>
            )}
        </motion.div>
    );
};

export default Suggestions;
