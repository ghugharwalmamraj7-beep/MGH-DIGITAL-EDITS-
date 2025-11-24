import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { CONFIG, SERVICES } from '../constants';
import { openUPI, addOrder } from '../services/storage';

interface Props {
    type: 'followers' | 'subscribers' | 'celebration';
    onBack: () => void;
}

const Service: React.FC<Props> = ({ type, onBack }) => {
    const isCel = type === 'celebration';
    const isSub = type === 'subscribers';
    const isFol = type === 'followers';

    const basePricePer1K = isCel ? CONFIG.CELEBRATION_OFFER_PRICE : (isSub ? CONFIG.SUBSCRIBERS_1K_PRICE : CONFIG.FOLLOWERS_1K_PRICE);
    const serviceName = isCel ? SERVICES.OFFER : (isSub ? SERVICES.YOUTUBE : SERVICES.INSTAGRAM);

    const [qty, setQty] = useState(1000);
    const [link, setLink] = useState('');
    const [step, setStep] = useState(1);
    const [txnId, setTxnId] = useState('');

    const totalPrice = Math.ceil((qty / 1000) * basePricePer1K);

    const handlePay = () => {
        if (!link) return alert("Please enter a link");
        openUPI(totalPrice, `${serviceName} - ${qty}`);
        setStep(2);
    };

    const handleConfirm = async () => {
        if (!txnId) return alert("Enter Transaction ID");
        await addOrder({
            type: serviceName,
            amount: totalPrice,
            details: `Quantity: ${qty} | Link: ${link}`,
            status: 'Pending'
        }, txnId);
        alert("Order Placed Successfully!");
        onBack();
    };

    return (
        <div className="pt-20 px-4 pb-10 min-h-screen">
            <button onClick={onBack} className="mb-6 text-gray-400 hover:text-white">← Back</button>
            
            <h1 className={`text-2xl font-black italic mb-2 ${isCel ? 'text-neon-yellow' : 'text-white'}`}>
                {isCel ? 'CELEBRATION OFFER' : (isSub ? 'YOUTUBE BOOST' : 'INSTAGRAM BOOST')}
            </h1>
            <p className="text-gray-400 text-sm mb-8">Premium quality, non-drop, fast start.</p>

            {step === 1 ? (
                <GlassCard glow={isCel ? 'yellow' : 'cyan'}>
                    <div className="space-y-6">
                        <div>
                            <label className="text-xs text-gray-400 uppercase font-bold tracking-wider">Quantity</label>
                            <div className="flex gap-2 mt-2 overflow-x-auto">
                                {[1000, 2000, 5000, 10000].map(q => (
                                    <button 
                                        key={q}
                                        onClick={() => setQty(q)}
                                        className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${qty === q ? 'bg-white text-black' : 'bg-black/40 text-gray-400 border border-white/10'}`}
                                    >
                                        {q >= 1000 ? `${q/1000}k` : q}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-xs text-gray-400 uppercase font-bold tracking-wider">Link</label>
                            <input 
                                value={link}
                                onChange={e => setLink(e.target.value)}
                                placeholder={isSub ? "https://youtube.com/..." : "https://instagram.com/..."}
                                className="w-full mt-2 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-neon-cyan outline-none"
                            />
                        </div>

                        <div className="py-4 border-t border-white/10 flex justify-between items-center">
                            <span className="text-gray-400">Total Price</span>
                            <span className="text-3xl font-black text-white">₹{totalPrice}</span>
                        </div>

                        <button onClick={handlePay} className="w-full bg-neon-cyan text-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform">
                            PAY NOW via UPI
                        </button>
                    </div>
                </GlassCard>
            ) : (
                <GlassCard>
                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-neon-yellow/20 rounded-full flex items-center justify-center mx-auto text-2xl">⚠️</div>
                        <h3 className="text-xl font-bold">Verify Payment</h3>
                        <p className="text-sm text-gray-400">Please enter the UPI Transaction ID (UTR) to confirm your order.</p>
                        
                        <input 
                            value={txnId}
                            onChange={e => setTxnId(e.target.value)}
                            placeholder="Example: 4281xxxxxx"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-neon-yellow outline-none text-center"
                        />

                        <button onClick={handleConfirm} className="w-full bg-neon-yellow text-black font-bold py-3 rounded-xl">
                            CONFIRM ORDER
                        </button>
                         <button onClick={() => setStep(1)} className="text-xs text-gray-500 underline">Cancel</button>
                    </div>
                </GlassCard>
            )}
        </div>
    );
};

export default Service;