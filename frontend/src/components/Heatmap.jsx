import { useState, useEffect } from 'react';
import './Heatmap.css';

const Heatmap = () => {
    const [heatmapData, setHeatmapData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHeatmap = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/market/heatmap');
                if (!res.ok) throw new Error("Failed to fetch heatmap data");
                const data = await res.json();
                setHeatmapData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHeatmap();
    }, []);

    if (loading) return <div className="heatmap-loader">Loading City Heatmap...</div>;
    if (error) return <div className="heatmap-error">Error loading heatmap: {error}</div>;

    return (
        <div className="heatmap-container glass-panel p-6 mt-6">
            <div className="heatmap-header">
                <h3>🗺️ City AI Risk Heatmap</h3>
                <p>Live AI tool penetration metrics across major tech hubs based on recent L1 pipeline data.</p>
            </div>

            <div className="heatmap-grid">
                {Object.entries(heatmapData).map(([city, data]) => (
                    <div key={city} className={`city-card ${data.color.toLowerCase()}`}>
                        <div className="city-info">
                            <h4 className="city-name">{city}</h4>
                            <span className="openings">{data.total_openings} Jobs Available</span>
                        </div>
                        <div className="city-score">
                            <span className="score-value">{data.score}</span>
                            <span className="score-label">Risk</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Heatmap;
