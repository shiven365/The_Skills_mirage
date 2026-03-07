import { useState, useEffect } from 'react';
import { TrendingUp, Award, ShieldAlert, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from './Sidebar';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('tabA');
    const [trends, setTrends] = useState([]);
    const [skills, setSkills] = useState([]);
    const [vulnerabilities, setVulnerabilities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all L1 data concurrently
        const fetchMarketData = async () => {
            setLoading(true);
            try {
                const [trendsRes, skillsRes, vulRes] = await Promise.all([
                    fetch('http://localhost:8000/api/market/trends'),
                    fetch('http://localhost:8000/api/market/skills'),
                    fetch('http://localhost:8000/api/market/vulnerability')
                ]);

                if (trendsRes.ok) setTrends(await trendsRes.json());
                if (skillsRes.ok) setSkills(await skillsRes.json());
                if (vulRes.ok) setVulnerabilities(await vulRes.json());
            } catch (err) {
                console.error("Failed to load L1 data:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMarketData();
    }, []);

    return (
        <div className="flex flex-col gap-8 animate-fade-in w-full">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold text-white tracking-tight">Market Dashboard (Layer 1)</h2>
                <p className="text-text-muted text-lg">Live scraping macro-intelligence + Vulnerability Indexing</p>
            </div>

            <div className="flex gap-2 border-b border-white/10 pb-4 overflow-x-auto no-scrollbar">
                <button
                    className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap",
                        activeTab === 'tabA'
                            ? "bg-primary text-white shadow-[0_4px_15px_rgba(79,124,255,0.4)]"
                            : "bg-white/5 text-text-muted hover:text-white hover:bg-white/10 border border-white/5"
                    )}
                    onClick={() => setActiveTab('tabA')}
                >
                    <TrendingUp size={18} /> Hiring Trends
                </button>
                <button
                    className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap",
                        activeTab === 'tabB'
                            ? "bg-primary text-white shadow-[0_4px_15px_rgba(79,124,255,0.4)]"
                            : "bg-white/5 text-text-muted hover:text-white hover:bg-white/10 border border-white/5"
                    )}
                    onClick={() => setActiveTab('tabB')}
                >
                    <Award size={18} /> Skills Intelligence
                </button>
                <button
                    className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap",
                        activeTab === 'tabC'
                            ? "bg-danger-red text-white shadow-[0_4px_15px_rgba(255,77,77,0.4)]"
                            : "bg-white/5 text-text-muted hover:text-white hover:bg-white/10 border border-white/5"
                    )}
                    onClick={() => setActiveTab('tabC')}
                >
                    <ShieldAlert size={18} /> AI Vulnerability Index
                </button>
            </div>

            <div className="glass-panel-gravity p-6 md:p-8">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-10 h-10 border-4 border-white/20 border-t-primary rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <>
                        {/* TAB A: Hiring Trends */}
                        {activeTab === 'tabA' && (
                            <div className="animate-fade-in">
                                <h3 className="text-xl font-semibold mb-6 text-white tracking-wide">Volume Trends by Category & City</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {trends.map((trend, i) => (
                                        <div key={i} className="bg-[#11131A] rounded-2xl p-6 border border-[#1a1e29] hover:border-white/10 transition-all duration-300 flex flex-col h-full group">
                                            <div className="text-lg font-semibold text-white mb-2 leading-tight group-hover:text-primary transition-colors pr-4">{trend.category}</div>
                                            <div className="text-sm text-text-muted mb-6 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0"></span>
                                                {trend.city}
                                            </div>
                                            <div className="flex items-end gap-3 mt-auto">
                                                <div className={cn(
                                                    "text-4xl font-bold tracking-tight flex items-center gap-1",
                                                    trend.trend_percentage > 0 ? "text-success-green" : "text-danger-red"
                                                )}>
                                                    {trend.trend_percentage > 0 ? (
                                                        <ArrowUpRight className="w-7 h-7" strokeWidth={3} />
                                                    ) : (
                                                        <ArrowDownRight className="w-7 h-7" strokeWidth={3} />
                                                    )}
                                                    {Math.abs(trend.trend_percentage)}%
                                                </div>
                                                <span className="text-xs bg-white/5 border border-white/5 px-2 py-1 rounded-md text-text-muted mb-1 font-medium">{trend.time_range}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* TAB B: Skills Intelligence */}
                        {activeTab === 'tabB' && (
                            <div className="animate-fade-in flex flex-col gap-12">
                                {[
                                    { title: "Top 10 Rising Skills", data: skills.filter(s => s.status === 'rising') },
                                    { title: "Top 10 Declining Skills", data: skills.filter(s => s.status === 'declining') }
                                ].map((section, idx) => section.data.length > 0 && (
                                    <div key={idx}>
                                        <h3 className="text-xl font-semibold mb-6 text-white tracking-wide">{section.title}</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {section.data.map((skill, i) => (
                                                <div key={i} className="group relative bg-[#11131A] border border-[#1a1e29] rounded-2xl p-6 hover:border-white/10 transition-all duration-300 flex flex-col h-full overflow-hidden">
                                                    
                                                    {/* Status Indicator Glow */}
                                                    <div className={cn(
                                                        "absolute top-0 right-0 w-32 h-32 -mr-10 -mt-10 rounded-full blur-3xl opacity-10 pointer-events-none transition-opacity group-hover:opacity-20",
                                                        skill.status === "rising" ? 'bg-success-green' : 'bg-danger-red'
                                                    )} />

                                                    <div className="flex justify-between items-start mb-10 relative z-10 gap-4">
                                                        <div className="text-xl font-bold text-white group-hover:text-primary transition-colors">{skill.skill_name}</div>
                                                        <div className={cn(
                                                            "px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider shrink-0",
                                                            skill.status === "rising"
                                                                ? "bg-success-green/10 text-success-green"
                                                                : "bg-danger-red/10 text-danger-red"
                                                        )}>
                                                            {skill.status}
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="relative z-10 mt-auto">
                                                        <div className="flex items-center justify-between mb-3">
                                                            <span className="text-[13px] text-text-muted font-bold uppercase tracking-wider">Gap Score</span>
                                                            <div className="flex items-baseline gap-1">
                                                                <strong className="text-white font-outfit text-3xl font-bold">{skill.gap_score}</strong>
                                                                <span className="text-sm text-text-muted/70 font-medium">/ 100</span>
                                                            </div>
                                                        </div>
                                                        
                                                        {/* Progress Bar */}
                                                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                                            <div 
                                                                className={cn(
                                                                    "h-full rounded-full transition-all duration-500",
                                                                    skill.status === "rising" ? 'bg-success-green' : 'bg-danger-red'
                                                                )}
                                                                style={{ width: `${skill.gap_score}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* TAB C: AI Vulnerability Index */}
                        {activeTab === 'tabC' && (
                            <div className="animate-fade-in">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                                    <h3 className="text-xl font-semibold flex items-center gap-2 text-danger-red glow-text-danger">
                                        <AlertTriangle size={24} className="animate-pulse-fast" />
                                        AI Displacement Watchlist
                                    </h3>
                                    <div className="group relative cursor-help flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm text-text-muted hover:text-white hover:bg-white/10 transition-colors">
                                        <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs">i</span>
                                        Methodology
                                        <div className="absolute right-0 top-full mt-2 w-72 bg-card/95 backdrop-blur-md border border-white/10 rounded-xl p-4 text-sm text-white opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-2xl z-20">
                                            Scores out of 100 based on relative hiring decline + density of AI tools mentioned in Job Descriptions vs peer roles.
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    {vulnerabilities.map((vul, i) => (
                                        <div key={i} className="bg-card/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-card/80 hover:scale-[1.01] transition-all duration-300 shadow-lg group">
                                            <div>
                                                <h4 className="text-xl font-semibold text-white mb-3 flex items-center flex-wrap gap-3">
                                                    {vul.role}
                                                    <span className="text-xs font-medium text-primary-light bg-primary/10 border border-primary/20 px-3 py-1 rounded-full tracking-wider uppercase">
                                                        {vul.city}
                                                    </span>
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {vul.signals.map((sig, j) => (
                                                        <span key={j} className="text-sm text-text-muted bg-white/5 border border-white/5 px-3 py-1 rounded-lg group-hover:border-white/10 transition-colors">
                                                            {sig}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex items-baseline gap-1 text-4xl font-bold font-outfit self-end md:self-auto shrink-0">
                                                <span className={cn(
                                                    vul.vulnerability_index > 50 ? "text-danger-red glow-text-danger" : "text-warning-orange glow-text-warning"
                                                )}>
                                                    {vul.vulnerability_index}
                                                </span>
                                                <span className="text-lg text-text-muted font-normal font-inter tracking-widest">/100</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
