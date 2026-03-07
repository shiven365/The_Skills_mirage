import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp, TrendingDown, Activity, ChevronRight, Zap } from 'lucide-react';
import { cn } from './Sidebar';

export default function Prediction() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPredictions = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/predictions/dashboard');
                const result = await response.json();
                setData(result);
            } catch (error) {
                console.error('Error fetching predictions:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPredictions();
    }, []);

    if (loading || !data) {
        return (
            <div className="flex items-center justify-center h-full min-h-[600px]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <p className="text-text-muted font-medium animate-pulse">Running NLP Analysis on 2019 vs 2026 Datasets...</p>
                </div>
            </div>
        );
    }

    // Helper to determine line color based on growth/decline
    const getRoleColor = (roleName) => {
        const metric = data.metrics.find(m => m.role === roleName);
        if (!metric) return "#8e9bb0"; // Neutral grey
        
        if (metric.percentage_change < -10) return "#ef4444"; // Red for decline
        if (metric.percentage_change > 10) return "#10b981"; // Green for growth
        return "#8e9bb0"; // Neutral for stable
    };

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in pb-24">
            
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Job Market Pre-cognition</h1>
                <p className="text-text-muted">Analyzing evolutionary patterns: 2019 Dataset vs Current Live Market DB</p>
            </div>

            {/* Automation Risk Banner */}
            {data.automation_alerts && data.automation_alerts.length > 0 && (
                <div className="bg-danger-red/10 border border-danger-red/30 rounded-xl p-4 flex items-start gap-4">
                    <AlertCircle className="text-danger-red w-6 h-6 mt-1 flex-shrink-0" />
                    <div>
                        <h3 className="text-danger-red font-bold text-lg mb-1">High Automation Risk Detected</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.automation_alerts.map((alert, idx) => (
                                <span key={idx} className="bg-danger-red/20 text-danger-red text-sm px-3 py-1 rounded-full font-medium">
                                    {alert}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Main Interactive Chart */}
            <div className="bg-[#11131A] border border-[#1a1e29] rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Job Market Trend Analysis (2019 - Current)
                </h2>
                
                <div className="h-[400px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data.chart_data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2a2e39" vertical={false} />
                            <XAxis 
                                dataKey="year" 
                                stroke="#8e9bb0" 
                                tick={{ fill: '#8e9bb0' }} 
                                axisLine={false} 
                                tickLine={false}
                            />
                            <YAxis 
                                stroke="#8e9bb0" 
                                tick={{ fill: '#8e9bb0' }} 
                                axisLine={false} 
                                tickLine={false}
                                tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(1)}k` : val}
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#11131A', borderColor: '#2a2e39', borderRadius: '12px', color: '#fff' }}
                                itemStyle={{ fontWeight: 500 }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            
                            {data.roles.map((role, idx) => (
                                <Line 
                                    key={idx}
                                    type="monotone" 
                                    dataKey={role} 
                                    name={`${role} (Old vs New)`}
                                    stroke={getRoleColor(role)} 
                                    strokeWidth={3}
                                    dot={{ r: 4, strokeWidth: 2 }}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Predictions & NLP Insights Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Future Predictions Table */}
                <div className="bg-[#11131A] border border-[#1a1e29] rounded-2xl p-6 flex flex-col h-full">
                    <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-warning-yellow" />
                        Future Job Demand Prediction
                    </h2>
                    
                    <div className="space-y-4 flex-grow">
                        {data.metrics.map((metric, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#0A0A0F] rounded-xl border border-white/5 gap-3">
                                <div className="font-medium text-white min-w-[140px]">{metric.role}</div>
                                
                                <div className="flex items-center gap-2 text-text-muted text-sm">
                                    <ChevronRight className="w-4 h-4 opacity-50" />
                                    <span>Future Trend:</span>
                                    <span className={cn(
                                        "font-bold",
                                        metric.future_trend.includes("Increase") ? "text-success-green" : 
                                        metric.future_trend.includes("Decrease") ? "text-danger-red" : "text-white"
                                    )}>
                                        {metric.future_trend}
                                    </span>
                                </div>
                                
                                <div className="text-xs text-text-muted/70 italic text-right max-w-[200px]">
                                    {metric.reason}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* NLP Insights */}
                <div className="bg-[#11131A] border border-[#1a1e29] rounded-2xl p-6 flex flex-col h-full">
                    <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-primary" />
                        NLP Generated Insights
                    </h2>
                    
                    <div className="space-y-5 flex-grow">
                        {data.nlp_insights.map((insight, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                                <p className="text-text-muted leading-relaxed text-sm md:text-base">
                                    {insight}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Job Market Evolution Summary */}
            <div className="mt-8 pt-8 border-t border-white/10">
                <h2 className="text-2xl font-bold text-white mb-8">Job Market Evolution (2019 vs Current)</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    {/* Top Growing */}
                    <div className="bg-[#11131A] border border-[#1a1e29] rounded-2xl p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-success-green/10 flex items-center justify-center">
                                <TrendingUp className="w-4 h-4 text-success-green" />
                            </div>
                            <h3 className="text-lg font-bold text-white">Top Growing Roles</h3>
                        </div>
                        <div className="space-y-4">
                            {data.summary.top_growing.map((role, idx) => (
                                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                                    <span className="text-text-muted font-medium">{idx + 1}. {role.role}</span>
                                    <span className="px-2 py-1 bg-success-green/10 text-success-green text-xs font-bold rounded">
                                        {role.trend_str}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top Declining */}
                    <div className="bg-[#11131A] border border-[#1a1e29] rounded-2xl p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-danger-red/10 flex items-center justify-center">
                                <TrendingDown className="w-4 h-4 text-danger-red" />
                            </div>
                            <h3 className="text-lg font-bold text-white">Top Declining Roles</h3>
                        </div>
                        <div className="space-y-4">
                            {data.summary.top_declining.map((role, idx) => (
                                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                                    <span className="text-text-muted font-medium">{idx + 1}. {role.role}</span>
                                    <span className="px-2 py-1 bg-danger-red/10 text-danger-red text-xs font-bold rounded">
                                        {role.trend_str}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Automation Impact */}
                    <div className="bg-gradient-to-br from-[#11131A] to-[#1a1e29] border border-[#2a2e39] rounded-2xl p-6 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                        <h3 className="text-lg font-bold text-white mb-4 relative z-10">Automation Impact</h3>
                        <div className="space-y-4 relative z-10">
                            <p className="text-sm text-text-muted leading-relaxed">
                                <strong className="text-danger-red font-medium">Routine roles</strong> such as <span className="text-white">Data Entry</span> and <span className="text-white">Telecalling</span> show strong decline, indicating high automation risk.
                            </p>
                            <p className="text-sm text-text-muted leading-relaxed">
                                <strong className="text-success-green font-medium">Technology roles</strong> such as <span className="text-white">AI Engineers</span> and <span className="text-white">Data Analysts</span> show significant growth and strong future demand.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}
