import { useState } from 'react';
import './WorkerApp.css';
import Chatbot from './Chatbot';
import Heatmap from './Heatmap';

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
        <div className="worker-app grid-layout">
            {/* Left Column: Input Form */}
            <div className="input-section glass-panel p-6">
                <h2 className="section-title">What the Worker Tells You</h2>
                <p className="section-subtitle">No CV. No long forms. Four inputs - and the system does the heavy lifting.</p>

                <form onSubmit={handleSubmit} className="worker-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>1. Current Job Title</label>
                            <input
                                type="text"
                                name="job_title"
                                placeholder="e.g. Senior Executive, BPO"
                                value={formData.job_title}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>2. City</label>
                            <input
                                type="text"
                                name="city"
                                placeholder="e.g. Pune"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>3. Years of Experience</label>
                            <input
                                type="number"
                                name="experience_years"
                                placeholder="Integer"
                                value={formData.experience_years}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group important-input">
                        <label>
                            <span className="icon">💡</span>
                            4. Short Write-Up (100–200 words) - The Most Important Input
                        </label>
                        <textarea
                            name="write_up"
                            placeholder="What you do day-to-day. What you are good at. What work you want to move toward..."
                            value={formData.write_up}
                            onChange={handleChange}
                            rows={5}
                            required
                        ></textarea>
                        <small>Extracts implicit skills, tools, soft skills, and aspirations no job title reveals.</small>
                    </div>

                    <button type="submit" className="btn-primary w-full" disabled={loading}>
                        {loading ? <span className="loader"></span> : 'Generate Intelligence'}
                    </button>

                    {error && <div className="error-message">{error}</div>}
                </form>

                {/* Always-on Market Context */}
                <Heatmap />
            </div>

            {/* Right Column: Output Results */}
            {result && (
                <div className="results-section animate-fade-in flex-col gap-4">
                    <div className="top-results flex gap-4">

                        {/* Risk Score Card */}
                        <div className={`result-card risk-card ${result.risk_level === 'HIGH RISK' ? 'high' : 'low'}`}>
                            <div className="card-header">
                                <h3>⚠️ AI Risk Score</h3>
                            </div>
                            <div className="score-display">
                                <span className="score-large">{result.risk_score}</span> <span className="score-out-of">/ 100</span>
                            </div>
                            <h4 className="risk-level">{result.risk_level}</h4>
                            <ul className="risk-factors">
                                {result.risk_factors.map((factor, idx) => (
                                    <li key={idx}>{factor}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Reskilling Path Card */}
                        <div className="result-card path-card">
                            <div className="card-header">
                                <h3>🎓 Reskilling Path</h3>
                            </div>
                            <p className="target-role">→ {result.target_role}</p>
                            <p className="verified-badge">(Hiring in {formData.city} - L1 verified)</p>

                            <ul className="timeline">
                                {result.reskilling_path.map((step, idx) => (
                                    <li key={idx} className="timeline-item">
                                        <span className="week-badge">{step.week}</span>
                                        <div className="course-info">
                                            <strong>{step.course_name}</strong>
                                            <span>({step.platform}, {step.duration_hours} hrs/wk)</span>
                                            <a href={step.link} target="_blank" rel="noreferrer" className="course-link">View Course</a>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Chatbot Card */}
                    <Chatbot workerProfile={formData} />
                </div>
            )}
        </div>
    );
};

export default WorkerApp;
