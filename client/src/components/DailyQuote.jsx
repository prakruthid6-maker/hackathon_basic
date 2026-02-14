import { useState, useEffect } from 'react';

const quotes = [
    "You are enough just as you are.",
    "Breathe. It’s just a bad day, not a bad life.",
    "Your mental health is a priority. Your happiness is an essential. Your self-care is a necessity.",
    "It is okay to not be okay as long as you are not giving up.",
    "Self-care is how you take your power back.",
    "You don’t have to control your thoughts. You just have to stop letting them control you.",
    "There is hope, even when your brain tells you there isn’t.",
    "One small crack does not mean that you are broken, it means that you were put to the test and you didn’t fall apart.",
    "Happiness can be found even in the darkest of times, if one only remembers to turn on the light.",
    "You are stronger than you know."
];

const DailyQuote = () => {
    const [quote, setQuote] = useState("");

    useEffect(() => {
        // Pick a random quote on mount
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setQuote(randomQuote);
    }, []);

    return (
        <div className="text-center mt-6 max-w-2xl mx-auto px-4">
            <p className="text-lg font-medium text-gray-500 italic">
                ✨ "{quote}"
            </p>
        </div>
    );
};

export default DailyQuote;
