import React, { useState, useEffect, Suspense } from 'react';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import Home from './pages/Home';
import Service from './pages/Service';
import Referral from './pages/Referral';
import Profile from './pages/Profile';
import Premium from './pages/Premium';
import Orders from './pages/Orders';
import { getCurrentUser } from './services/storage';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [page, setPage] = useState('home');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const user = getCurrentUser();
        setIsAuthenticated(!!user);
        setIsLoading(false);
    }, []);

    const handleLogin = () => {
        setIsAuthenticated(true);
        setPage('home');
    };

    if (isLoading) return <div className="min-h-screen bg-black flex items-center justify-center text-neon-cyan">Loading Studio...</div>;

    if (!isAuthenticated) return <AuthPage onLogin={handleLogin} />;

    return (
        <div className="min-h-screen relative font-sans">
            <Navbar onNavigate={setPage} activePage={page} />
            
            <main>
                {page === 'home' && <Home onNavigate={setPage} />}
                {page === 'followers' && <Service type="followers" onBack={() => setPage('home')} />}
                {page === 'subscribers' && <Service type="subscribers" onBack={() => setPage('home')} />}
                {page === 'celebration' && <Service type="celebration" onBack={() => setPage('home')} />}
                {page === 'referral' && <Referral onBack={() => setPage('home')} />}
                {page === 'profile' && <Profile onBack={() => setPage('home')} />}
                {page === 'premium' && <Premium onBack={() => setPage('home')} />}
                {page === 'orders' && <Orders onBack={() => setPage('home')} />}
            </main>
        </div>
    );
};

export default App;