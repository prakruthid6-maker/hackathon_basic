const Help = () => {
    return (
        <div className="min-h-screen pt-24 px-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Help & Support</h1>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass p-8 bg-white">
                    <h2 className="text-2xl font-bold mb-4 text-red-500">Emergency Helplines</h2>
                    <ul className="space-y-4 text-lg">
                        <li><strong>National Suicide Prevention Lifeline:</strong> 988</li>
                        <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                        <li><strong>Emergency Services:</strong> 911</li>
                    </ul>
                </div>

                <div className="glass p-8 bg-white">
                    <h2 className="text-2xl font-bold mb-4 text-blue-500">Find a Counselor</h2>
                    <p className="mb-4 text-gray-600">Use your location to find nearby mental health professionals.</p>
                    <button
                        className="btn-primary w-full flex items-center justify-center gap-2"
                        onClick={() => {
                            if (navigator.geolocation) {
                                navigator.geolocation.getCurrentPosition((position) => {
                                    const { latitude, longitude } = position.coords;
                                    const url = `https://www.google.com/maps/search/mental+health+counselors+near+me/@${latitude},${longitude},12z`;
                                    window.open(url, '_blank');
                                }, () => {
                                    alert('Location access denied. Please enable location services.');
                                });
                            } else {
                                alert("Geolocation is not supported by this browser.");
                            }
                        }}
                    >
                        📍 Detect Location & Find Counselors
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Help;
