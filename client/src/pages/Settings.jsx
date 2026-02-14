import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Settings = () => {
    const navigate = useNavigate();

    const handleDeleteData = async () => {
        if (confirm("Are you sure you want to delete ALL your data? This cannot be undone.")) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete('http://localhost:8000/entries', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert("All data deleted.");
                navigate('/dashboard');
            } catch (e) {
                alert("Failed to delete data.");
            }
        }
    };

    return (
        <div className="min-h-screen pt-24 px-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Settings</h1>

            <div className="glass p-8 space-y-6">
                <div className="flex items-center justify-between">
                    <span className="text-lg">Dark Mode</span>
                    <button className="bg-gray-300 px-4 py-2 rounded-full text-gray-700" onClick={() => alert("Coming soon!")}>Toggle</button>
                </div>

                <hr className="border-gray-200" />

                <div>
                    <h3 className="text-xl font-bold text-red-500 mb-2">Danger Zone</h3>
                    <p className="text-gray-600 mb-4">Permanently delete all your journal entries and mood data.</p>
                    <button onClick={handleDeleteData} className="px-6 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                        Delete All Data
                    </button>
                </div>

                <div className="mt-8 text-sm text-gray-400">
                    <p><strong>Privacy Promise:</strong> Your data is stored securely and is never shared with third parties.</p>
                </div>
            </div>
        </div>
    );
};

export default Settings;
