import { useState, useEffect } from 'react';
import { Map, Activity, MapPin } from 'lucide-react';
import { cn } from './Sidebar';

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

    if (loading) return (
        <div className="flex flex-col items-center justify-center p-12 glass-panel-gravity">
            <div className="w-8 h-8 border-4 border-white/20 border-t-primary rounded-full animate-spin mb-4"></div>
            <p className="text-text-muted animate-pulse">Loading City Heatmap...</p>
        </div>
    );

    if (error) return (
        <div className="p-6 bg-danger-red/10 border border-danger-red/20 rounded-2xl text-danger-red flex items-center gap-3">
            <Activity size={20} />
            <span>Error loading heatmap: {error}</span>
        </div>
    );

    return (
        <div className="glass-panel-gravity p-6 flex flex-col gap-6 animate-fade-in w-full">
            <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Map size={24} className="text-primary" />
                    Geographic Risk Distrbution
                </h3>
                <p className="text-sm text-text-muted">Live AI tool penetration metrics across major tech hubs based on recent L1 pipeline data.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {Object.entries(heatmapData).map(([city, data]) => (
                    <div
                        key={city}
                        className="group relative bg-black/40 border border-white/5 rounded-2xl p-5 hover:bg-card/80 hover:border-white/10 transition-all duration-300 overflow-hidden"
                    >
                        {/* Status Indicator Glow */}
                        <div className={cn(
                            "absolute top-0 right-0 w-32 h-32 -mr-10 -mt-10 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity group-hover:opacity-40",
                            data.color.toLowerCase() === 'red' ? 'bg-danger-red' : data.color.toLowerCase() === 'yellow' ? 'bg-warning-orange' : 'bg-success-green'
                        )} />

                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div>
                                <h4 className="text-lg font-bold text-white mb-1 flex items-center gap-1.5 group-hover:text-primary-light transition-colors">
                                    <MapPin size={16} className="text-primary" /> {city}
                                </h4>
                                <span className="text-xs font-semibold text-text-muted tracking-wider uppercase bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                                    {data.total_openings} Jobs Available
                                </span>
                            </div>

                            <div className="flex flex-col items-end">
                                <span className={cn(
                                    "text-3xl font-bold font-outfit leading-none",
                                    data.color.toLowerCase() === 'red' ? 'text-danger-red glow-text-danger' : data.color.toLowerCase() === 'yellow' ? 'text-warning-orange glow-text-warning' : 'text-success-green'
                                )}>
                                    {data.score}
                                </span>
                                <span className="text-xs text-text-muted uppercase tracking-widest mt-1">Risk</span>
                            </div>
                        </div>

                        {/* Pseudo-Progress Bar based on Score (Assuming score is 0-100) */}
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative z-10 mt-2">
                            <div
                                className={cn(
                                    "h-full rounded-full",
                                    data.color.toLowerCase() === 'red' ? 'bg-danger-red shadow-[0_0_10px_rgba(255,77,77,0.8)]' : data.color.toLowerCase() === 'yellow' ? 'bg-warning-orange shadow-[0_0_10px_rgba(255,176,32,0.8)]' : 'bg-success-green shadow-[0_0_10px_rgba(16,185,129,0.8)]'
                                )}
                                style={{ width: `${data.score}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Heatmap;
