import { useState } from 'react';
import './Chatbot.css';

const Chatbot = ({ workerProfile }) => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello. I have analyzed your profile against live Layer 1 data. Ask me about your risk score, alternate roles, or reskilling paths.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch('http://localhost:8000/api/chat/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: input,
                    history: newMessages.slice(0, -1),
                    worker_profile: workerProfile,
                    language: input.match(/[\u0900-\u097F]/) ? 'hi' : 'en'
                })
            });

            const data = await res.json();
            setMessages([...newMessages, { role: 'assistant', content: data.response }]);
        } catch (err) {
            setMessages([...newMessages, { role: 'assistant', content: 'Connection error. Please try again.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chatbot-card">
            <div className="chat-header">
                <h3>💬 AI Intelligence Chatbot (EN + HI)</h3>
                <span className="context-badge">Context-Aware Data Loaded</span>
            </div>

            <div className="chat-history">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.role}`}>
                        <div className="message-bubble">{msg.content}</div>
                    </div>
                ))}
                {loading && (
                    <div className="message assistant">
                        <div className="message-bubble typing">
                            <span></span><span></span><span></span>
                        </div>
                    </div>
                )}
            </div>

            <form onSubmit={sendMessage} className="chat-input-area">
                <input
                    type="text"
                    placeholder="e.g., Why is my risk score high? or मुझे क्या करना चाहिए?"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={loading}
                />
                <button type="submit" disabled={loading || !input.trim()}>Send</button>
            </form>
        </div>
    );
};

export default Chatbot;
