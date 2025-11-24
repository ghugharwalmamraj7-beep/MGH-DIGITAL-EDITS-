import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { registerUser, loginUser, getUsers } from '../services/storage';

interface Props {
    onLogin: () => void;
}

const AuthPage: React.FC<Props> = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', referCode: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                const users = getUsers();
                const user = users.find(u => u.email === formData.email && u.password === formData.password);
                if (user) {
                    loginUser(user.email);
                    onLogin();
                } else {
                    setError('Invalid email or password');
                }
            } else {
                await registerUser(formData);
                onLogin();
            }
        } catch (err: any) {
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <GlassCard className="w-full max-w-sm" glow="cyan">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black text-white italic tracking-tighter">MGH <span className="text-neon-cyan">ID</span></h1>
                    <p className="text-gray-400 text-xs mt-2">Access the Creator Studio</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <input 
                                required 
                                placeholder="Full Name" 
                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-neon-cyan outline-none transition-colors"
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                            />
                        </div>
                    )}
                    <input 
                        required 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-neon-cyan outline-none transition-colors"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                    <input 
                        required 
                        type="password" 
                        placeholder="Password" 
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-neon-cyan outline-none transition-colors"
                        value={formData.password}
                        onChange={e => setFormData({...formData, password: e.target.value})}
                    />
                    {!isLogin && (
                        <input 
                            placeholder="Referral Code (Optional)" 
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-neon-cyan outline-none transition-colors uppercase font-mono"
                            value={formData.referCode}
                            onChange={e => setFormData({...formData, referCode: e.target.value})}
                        />
                    )}

                    {error && <p className="text-red-500 text-xs text-center">{error}</p>}

                    <button 
                        disabled={loading}
                        className="w-full bg-neon-cyan text-black font-bold py-3 rounded-xl hover:bg-cyan-400 transition-colors shadow-[0_0_15px_rgba(0,224,255,0.4)]"
                    >
                        {loading ? 'Processing...' : (isLogin ? 'ENTER STUDIO' : 'CREATE ACCOUNT')}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button onClick={() => setIsLogin(!isLogin)} className="text-xs text-gray-400 hover:text-white underline">
                        {isLogin ? "New user? Create account" : "Already have an ID? Login"}
                    </button>
                </div>
            </GlassCard>
        </div>
    );
};

export default AuthPage;