import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles } from 'lucide-react';
import { cn } from './Sidebar';

const Chatbot = ({ workerProfile }) => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello. I have analyzed your profile against live Layer 1 data. Ask me about your risk score, alternate roles, or reskilling paths.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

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
        <div className="glass-panel-gravity flex flex-col h-[500px] overflow-hidden w-full relative">
            {/* Background embellishments */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>

            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/20 backdrop-blur-md relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(123,92,255,0.4)]">
                        <Bot size={20} className="text-white" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white text-lg flex items-center gap-2">
                            AI Intelligence <span className="text-xs font-normal text-text-muted px-2 py-0.5 rounded-full bg-white/5 border border-white/10">(EN + HI)</span>
                        </h3>
                        <p className="text-xs text-secondary-light flex items-center gap-1 mt-0.5">
                            <Sparkles size={10} /> Context-Aware Data Loaded
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar relative z-10">
                {messages.map((msg, idx) => (
                    <div key={idx} className={cn(
                        "flex w-full animate-fade-in",
                        msg.role === 'user' ? "justify-end" : "justify-start"
                    )}>
                        <div className={cn(
                            "flex gap-3 max-w-[85%] md:max-w-[75%]",
                            msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                        )}>
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-auto",
                                msg.role === 'user' ? "bg-white/10" : "bg-primary/20"
                            )}>
                                {msg.role === 'user' ? <User size={14} className="text-white/70" /> : <Bot size={14} className="text-primary-light" />}
                            </div>

                            <div className={cn(
                                "px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed relative",
                                msg.role === 'user'
                                    ? "bg-white/10 text-white rounded-br-sm backdrop-blur-md border border-white/10 shadow-lg"
                                    : "bg-gradient-to-br from-primary/20 to-secondary/20 text-white rounded-bl-sm backdrop-blur-xl border border-primary/20 shadow-[0_4px_20px_rgba(79,124,255,0.1)]"
                            )}>
                                {msg.content}
                            </div>
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex w-full justify-start animate-fade-in">
                        <div className="flex gap-3 max-w-[75%]">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-auto">
                                <Bot size={14} className="text-primary-light animate-pulse" />
                            </div>
                            <div className="px-5 py-4 rounded-2xl rounded-bl-sm bg-primary/10 backdrop-blur-xl border border-primary/20 flex items-center gap-1.5 shadow-lg">
                                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-black/20 backdrop-blur-md border-t border-white/10 relative z-10 flex">
                <form onSubmit={sendMessage} className="relative flex items-center w-full max-w-4xl mx-auto">
                    <input
                        type="text"
                        placeholder="Why is my risk score high? / मुझे क्या करना चाहिए?"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={loading}
                        className="w-full bg-card/80 border border-white/10 rounded-full pl-6 pr-14 py-3.5 text-white placeholder:text-text-muted/60 focus:outline-none focus:border-primary/50 focus:bg-card focus:ring-1 focus:ring-primary/50 transition-all shadow-inner"
                    />
                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="absolute right-2 p-2 rounded-full bg-primary text-white hover:bg-primary-light disabled:opacity-50 disabled:hover:bg-primary transition-colors focus:outline-none flex items-center justify-center"
                    >
                        <Send size={18} className="translate-x-[1px]" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chatbot;
