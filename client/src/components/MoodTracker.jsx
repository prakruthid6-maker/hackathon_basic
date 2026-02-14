import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const MoodTracker = ({ data }) => {
    const chartData = {
        labels: data.dates,
        datasets: [
            {
                label: 'Mood Score',
                data: data.moods,
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Weekly Mood Trend',
            },
        },
        scales: {
            y: {
                min: 0,
                max: 10,
            },
        },
    };

    return (
        <div className="glass p-6 w-full h-80 flex justify-center items-center">
            {data.dates.length > 0 ? (
                <Line options={options} data={chartData} />
            ) : (
                <p className="text-gray-500">No data available yet.</p>
            )}
        </div>
    );
};

export default MoodTracker;
