import { useState, useEffect } from 'react';
import './Dashboard.css';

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
        <div className="dashboard-container animate-fade-in">
            <div className="dashboard-header">
                <h2>Job Market Dashboard (Layer 1)</h2>
                <p>Live scraping macro-intelligence + Vulnerability Indexing</p>
            </div>

            <div className="dashboard-tabs">
                <button
                    className={`tab-btn ${activeTab === 'tabA' ? 'active' : ''}`}
                    onClick={() => setActiveTab('tabA')}
                >
                    Tab A: Hiring Trends
                </button>
                <button
                    className={`tab-btn ${activeTab === 'tabB' ? 'active' : ''}`}
                    onClick={() => setActiveTab('tabB')}
                >
                    Tab B: Skills Intelligence
                </button>
                <button
                    className={`tab-btn tab-critical ${activeTab === 'tabC' ? 'active' : ''}`}
                    onClick={() => setActiveTab('tabC')}
                >
                    Tab C: AI Vulnerability Index
                </button>
            </div>

            <div className="dashboard-content glass-panel p-6">
                {loading ? (
                    <div className="flex justify-center py-10"><span className="loader"></span></div>
                ) : (
                    <>
                        {/* TAB A: Hiring Trends */}
                        {activeTab === 'tabA' && (
                            <div className="tab-pane">
                                <h3 className="pane-title">Volume Trends by Category & City</h3>
                                <div className="data-grid">
                                    {trends.map((trend, i) => (
                                        <div key={i} className="data-card stat-card">
                                            <div className="stat-label">{trend.category}</div>
                                            <div className="stat-city">{trend.city}</div>
                                            <div className={`stat-value ${trend.trend_percentage < 0 ? 'negative' : 'positive'}`}>
                                                {trend.trend_percentage > 0 ? '↑' : '↓'} {Math.abs(trend.trend_percentage)}%
                                                <span className="time-range">({trend.time_range})</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* TAB B: Skills Intelligence */}
                        {activeTab === 'tabB' && (
                            <div className="tab-pane">
                                <h3 className="pane-title">Top Rising vs Declining Skills</h3>
                                <div className="data-grid">
                                    {skills.map((skill, i) => (
                                        <div key={i} className={`data-card skill-card ${skill.status}`}>
                                            <div className="skill-name">{skill.skill_name}</div>
                                            <div className="skill-status badge">{skill.status.toUpperCase()}</div>
                                            <div className="gap-score">
                                                Gap Score: <strong>{skill.gap_score}/100</strong>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* TAB C: AI Vulnerability Index */}
                        {activeTab === 'tabC' && (
                            <div className="tab-pane">
                                <div className="pane-header flex justify-between items-center mb-6">
                                    <h3 className="pane-title critical-text">⚠️ AI Displacement Watchlist</h3>
                                    <div className="methodology-panel tooltip">
                                        ⓘ Methodology
                                        <span className="tooltip-text">Scores out of 100 based on relative hiring decline + density of AI tools mentioned in Job Descriptions vs peer roles.</span>
                                    </div>
                                </div>

                                <div className="vul-list flex-col gap-4">
                                    {vulnerabilities.map((vul, i) => (
                                        <div key={i} className="vul-row glass-panel flex justify-between items-center">
                                            <div className="vul-info">
                                                <h4>{vul.role} <span className="city-tag">{vul.city}</span></h4>
                                                <div className="signals">
                                                    {vul.signals.map((sig, j) => <span key={j} className="signal-tag">{sig}</span>)}
                                                </div>
                                            </div>
                                            <div className={`vul-score-badge ${vul.vulnerability_index > 50 ? 'high' : 'low'}`}>
                                                {vul.vulnerability_index}
                                                <span>/100</span>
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
