import { useState } from 'react';
import Chatbot from './Chatbot';
import Heatmap from './Heatmap';
import { cn } from './Sidebar';
import { Briefcase, MapPin, Clock, Brain, AlertTriangle, ChevronRight, CheckCircle2 } from 'lucide-react';

const WorkerApp = () => {
    const [formData, setFormData] = useState({
        job_title: '',
        city: '',
        experience_years: '',
        write_up: ''
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch('http://localhost:8000/api/worker/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    experience_years: parseInt(formData.experience_years, 10)
                })
            });

            if (!res.ok) throw new Error("Failed to process profile");
            const data = await res.json();
            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col xl:flex-row gap-8 animate-fade-in w-full">
            {/* Left Column: Input Form */}
            <div className="flex flex-col gap-6 xl:w-5/12 shrink-0">
                <div className="glass-panel-gravity p-6 md:p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">Worker Intelligence</h2>
                        <p className="text-text-muted">No CV. No long forms. Four inputs - and the system does the heavy lifting.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-text-muted flex items-center gap-2">
                                    <Briefcase size={16} className="text-primary" /> 1. Current Job Title
                                </label>
                                <input
                                    type="text"
                                    name="job_title"
                                    placeholder="e.g. Senior Executive, BPO"
                                    value={formData.job_title}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                />
                            </div>

                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex flex-col gap-2 flex-1">
                                    <label className="text-sm font-medium text-text-muted flex items-center gap-2">
                                        <MapPin size={16} className="text-primary" /> 2. City
                                    </label>
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="e.g. Pune"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    />
                                </div>
                                <div className="flex flex-col gap-2 flex-1">
                                    <label className="text-sm font-medium text-text-muted flex items-center gap-2">
                                        <Clock size={16} className="text-primary" /> 3. Experience (Yrs)
                                    </label>
                                    <input
                                        type="number"
                                        name="experience_years"
                                        placeholder="e.g. 5"
                                        value={formData.experience_years}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 mt-2">
                            <label className="text-sm font-medium text-white flex items-center gap-2 mb-1">
                                <Brain size={18} className="text-secondary drop-shadow-[0_0_8px_rgba(123,92,255,0.5)]" />
                                4. Short Write-Up (100–200 words)
                            </label>
                            <textarea
                                name="write_up"
                                placeholder="What you do day-to-day. What you are good at. What work you want to move toward..."
                                value={formData.write_up}
                                onChange={handleChange}
                                rows={5}
                                required
                                className="w-full bg-black/40 border border-secondary/30 rounded-xl px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] custom-scrollbar"
                            ></textarea>
                            <span className="text-xs text-text-muted mt-1 italic opacity-80">
                                Extracts implicit skills, tools, soft skills, and aspirations no job title reveals.
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={cn(
                                "w-full mt-4 py-3.5 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex justify-center items-center overflow-hidden relative group",
                                loading ? "bg-card border border-white/10 cursor-not-allowed" : "bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_20px_rgba(123,92,255,0.4)]"
                            )}
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span className="relative z-10 flex items-center gap-2">Generate Intelligence <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                                </>
                            )}
                        </button>

                        {error && (
                            <div className="mt-4 p-4 rounded-xl bg-danger-red/10 border border-danger-red/20 text-danger-red flex items-start gap-3 animate-fade-in">
                                <AlertTriangle size={20} className="shrink-0 mt-0.5" />
                                <div className="text-sm">{error}</div>
                            </div>
                        )}
                    </form>
                </div>
            </div>

            {/* Right Column: Output Results */}
            <div className="flex-1 flex flex-col gap-6">
                {!result && !loading && (
                    <div className="hidden xl:flex flex-1 items-center justify-center border-2 border-dashed border-white/10 rounded-3xl p-10 text-center glass-panel-gravity">
                        <div className="max-w-md flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
                                <Brain size={32} className="text-text-muted/50" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Awaiting Intelligence</h3>
                            <p className="text-text-muted">Fill out the profile on the left to generate personalized AI risk analysis and verified reskilling pathways.</p>
                        </div>
                    </div>
                )}

                {result && (
                    <div className="flex flex-col gap-6 animate-fade-in">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {/* Risk Score Card */}
                            <div className="glass-panel-gravity p-6 flex flex-col border-t-4 border-t-danger-red">
                                <div className="flex items-center gap-2 mb-6">
                                    <AlertTriangle className={result.risk_level === 'HIGH RISK' ? "text-danger-red animate-pulse-fast" : "text-warning-orange"} size={22} />
                                    <h3 className="text-lg font-semibold text-white">AI Risk Score</h3>
                                </div>

                                <div className="flex flex-col items-center justify-center mb-6 flex-1 py-4 text-center">
                                    <div className="flex items-baseline justify-center gap-1 mb-2">
                                        <span className={cn(
                                            "text-6xl font-bold font-outfit",
                                            result.risk_level === 'HIGH RISK' ? "text-danger-red glow-text-danger" : "text-warning-orange glow-text-warning"
                                        )}>{result.risk_score}</span>
                                        <span className="text-xl text-text-muted font-inter">/ 100</span>
                                    </div>
                                    <h4 className={cn(
                                        "text-lg font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider",
                                        result.risk_level === 'HIGH RISK' ? "bg-danger-red/10 text-danger-red border border-danger-red/20" : "bg-warning-orange/10 text-warning-orange border border-warning-orange/20"
                                    )}>{result.risk_level}</h4>
                                </div>

                                <div className="bg-black/20 rounded-xl p-4 border border-white/5">
                                    <p className="text-sm font-medium text-text-muted mb-2 uppercase tracking-wider flex items-center gap-2"><Briefcase size={14} /> Key Risk Factors</p>
                                    <ul className="flex flex-col gap-2">
                                        {result.risk_factors.map((factor, idx) => (
                                            <li key={idx} className="flex gap-2 text-sm text-white/90 leading-snug">
                                                <span className="text-danger-red/70 shrink-0 mt-0.5">•</span>
                                                {factor}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Reskilling Path Card */}
                            <div className="glass-panel-gravity p-6 flex flex-col border-t-4 border-t-success-green">
                                <div className="flex items-center gap-2 mb-6">
                                    <CheckCircle2 className="text-success-green" size={22} />
                                    <h3 className="text-lg font-semibold text-white">Reskilling Path</h3>
                                </div>

                                <div className="bg-success-green/5 border border-success-green/20 rounded-xl p-5 mb-6 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                                    <p className="text-sm text-success-green/80 font-medium mb-1 uppercase tracking-wider">Target Role</p>
                                    <p className="text-xl font-bold text-white mb-2">{result.target_role}</p>
                                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-success-green/20 text-success-green px-2.5 py-1 rounded-full border border-success-green/30">
                                        <CheckCircle2 size={12} /> L1 Verified (Hiring in {formData.city})
                                    </div>
                                </div>

                                <h4 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wider">Recommended Curriculum</h4>
                                <div className="relative pl-6 flex-1 flex flex-col justify-center">
                                    {/* Timeline line */}
                                    <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-success-green/50 to-primary/50 rounded-full"></div>

                                    <ul className="flex flex-col gap-5 relative">
                                        {result.reskilling_path.map((step, idx) => (
                                            <li key={idx} className="relative group">
                                                <div className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-card border-2 border-success-green group-hover:bg-success-green group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(16,185,129,0.5)] z-10"></div>
                                                <div className="bg-card/50 hover:bg-card/80 border border-white/5 hover:border-white/10 rounded-xl p-4 transition-all -mt-1 ml-2">
                                                    <span className="text-xs font-bold text-primary mb-1 block uppercase tracking-wide">{step.week}</span>
                                                    <strong className="text-white block mb-0.5 leading-snug group-hover:text-primary-light transition-colors">{step.course_name}</strong>
                                                    <div className="flex flex-wrap items-center gap-2 mb-2 text-sm text-text-muted">
                                                        <span className="bg-white/5 px-2 py-0.5 rounded-md">{step.platform}</span>
                                                        <span className="opacity-50">•</span>
                                                        <span>{step.duration_hours} hrs/wk</span>
                                                    </div>
                                                    <a
                                                        href={step.link}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-white transition-colors group/link"
                                                    >
                                                        View Course <ChevronRight size={12} className="group-hover/link:translate-x-0.5 transition-transform" />
                                                    </a>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Chatbot Card - Full Width below results */}
                        <div className="w-full">
                            <Chatbot workerProfile={formData} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkerApp;
