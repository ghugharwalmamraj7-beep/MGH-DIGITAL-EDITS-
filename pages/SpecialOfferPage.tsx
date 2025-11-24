
import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { UPI_VPA, PRICES, FORMSPREE_ENDPOINT, OFFER_EXPIRY_DATE } from '../constants';
import AdBanner from '../components/AdBanner';

interface SpecialOfferPageProps {
    onBack: () => void;
}

const SpecialOfferPage: React.FC<SpecialOfferPageProps> = ({ onBack }) => {
    const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const isExpired = new Date() > new Date(OFFER_EXPIRY_DATE);

    useEffect(() => {
        const timer = setInterval(() => {
            const difference = new Date(OFFER_EXPIRY_DATE).getTime() - new Date().getTime();
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            } else {
                clearInterval(timer);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const [formData, setFormData] = useState({
        name: '',
        link: '',
        quantity: 1000,
        email: '',
        phone: '',
    });
    const [screenshot, setScreenshot] = useState<File | null>(null);
    const [status, setStatus] = useState<'input' | 'payment' | 'submitting' | 'success' | 'error'>('input');
    
    const unitPrice = PRICES.offer_followers;
    const totalPrice = Math.ceil(formData.quantity * unitPrice);

    if (isExpired) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                <h2 className="text-2xl font-bold text-red-500 mb-2">Offer Expired</h2>
                <p className="text-gray-400 mb-6">The 3rd Year Anniversary Celebration offer has ended.</p>
                <Button onClick={onBack}>Back to Home</Button>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!screenshot) return alert("Upload screenshot");
        setStatus('submitting');
        
        const data = new FormData();
        data.append('service', 'Special Offer: 3rd Year Anniversary');
        data.append('name', formData.name);
        data.append('link', formData.link);
        data.append('quantity', formData.quantity.toString());
        data.append('total_price', `₹${totalPrice}`);
        data.append('email', formData.email);
        data.append('phone', formData.phone);
        data.append('screenshot', screenshot);

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
            if (response.ok) setStatus('success');
            else setStatus('error');
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen pb-20 pt-4 px-4 bg-gradient-to-b from-yellow-900/20 to-black">
            <button onClick={onBack} className="bg-gray-800 p-2 rounded-lg text-yellow-400 mb-4">← Back</button>
            
            <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-yellow-400 mb-2 tracking-tighter uppercase">3rd Year<br/>Celebration</h1>
                <div className="inline-block bg-red-600 text-white font-bold px-4 py-1 rounded-full text-sm animate-pulse">LIMITED TIME OFFER</div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-8 text-center max-w-sm mx-auto">
                <div className="bg-gray-800 rounded p-2"><div className="text-xl font-bold text-yellow-400">{timeLeft.days}</div><div className="text-[10px] text-gray-500">DAYS</div></div>
                <div className="bg-gray-800 rounded p-2"><div className="text-xl font-bold text-yellow-400">{timeLeft.hours}</div><div className="text-[10px] text-gray-500">HRS</div></div>
                <div className="bg-gray-800 rounded p-2"><div className="text-xl font-bold text-yellow-400">{timeLeft.minutes}</div><div className="text-[10px] text-gray-500">MINS</div></div>
                <div className="bg-gray-800 rounded p-2"><div className="text-xl font-bold text-yellow-400">{timeLeft.seconds}</div><div className="text-[10px] text-gray-500">SECS</div></div>
            </div>

            {status === 'success' ? (
                <Card className="text-center py-12">
                    <div className="text-4xl mb-4">🎉</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Offer Claimed!</h2>
                    <p className="text-gray-400">Your order is being processed.</p>
                    <Button onClick={onBack} className="mt-6">Done</Button>
                </Card>
            ) : status === 'input' ? (
                <Card className="border-yellow-500/50 shadow-yellow-500/10">
                    <div className="text-center mb-6">
                        <p className="text-gray-400">Instagram Followers</p>
                        <p className="text-4xl font-black text-white">₹65 <span className="text-lg font-normal text-gray-500">/ 1K</span></p>
                    </div>
                    <form onSubmit={() => setStatus('payment')} className="space-y-4">
                        <input required placeholder="Your Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded p-3" />
                        <input required placeholder="Instagram Link" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded p-3" />
                        <div>
                            <label className="text-sm text-gray-400">Quantity</label>
                            <input type="number" value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} className="w-full bg-gray-900 border border-gray-700 rounded p-3" min={100} />
                        </div>
                        <div className="flex justify-between items-center py-2 border-t border-gray-800">
                            <span>Total</span>
                            <span className="text-xl font-bold text-yellow-400">₹{totalPrice}</span>
                        </div>
                        <Button className="w-full">Claim Offer Now</Button>
                    </form>
                </Card>
            ) : (
                <Card>
                    <h3 className="text-xl font-bold text-center mb-4 text-yellow-400">Pay ₹{totalPrice}</h3>
                    <div className="bg-white p-2 rounded-lg w-48 h-48 mx-auto mb-4">
                        <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${UPI_VPA}&pn=MGH%20OFFER&am=${totalPrice}&cu=INR`} className="w-full h-full" alt="QR" />
                    </div>
                    <p className="text-center text-xs text-gray-500 mb-6">UPI: {UPI_VPA}</p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input required type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded p-3" />
                        <input required type="tel" placeholder="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded p-3" />
                        <div className="bg-gray-900 p-3 rounded border border-gray-700">
                            <label className="block text-sm text-gray-400 mb-2">Screenshot</label>
                            <input required type="file" onChange={e => e.target.files && setScreenshot(e.target.files[0])} className="text-sm text-gray-400 w-full" />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="secondary" onClick={() => setStatus('input')} type="button" className="flex-1">Back</Button>
                            <Button type="submit" className="flex-1" disabled={status === 'submitting'}>{status === 'submitting' ? '...' : 'Submit'}</Button>
                        </div>
                    </form>
                </Card>
            )}
            
            <div className="mt-8">
                <AdBanner />
            </div>
        </div>
    );
};

export default SpecialOfferPage;
