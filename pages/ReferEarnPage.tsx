
import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import AdBanner from '../components/AdBanner';
import { ADMOB_REWARDED_ID } from '../constants';

const ReferEarnPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [myCode, setMyCode] = useState('');
    const [wallet, setWallet] = useState(0);
    const [inputCode, setInputCode] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        let code = localStorage.getItem('mgh_referral_code');
        if (!code) {
            code = 'MGH' + Math.floor(10000 + Math.random() * 90000);
            localStorage.setItem('mgh_referral_code', code);
        }
        setMyCode(code);

        const bal = localStorage.getItem('mgh_wallet');
        setWallet(bal ? parseInt(bal) : 0);
    }, []);

    const handleRedeem = () => {
        if (!inputCode) return;
        if (inputCode === myCode) {
            setMessage("Cannot redeem your own code!");
            return;
        }
        
        const redeemed = localStorage.getItem('mgh_redeemed_code');
        if (redeemed) {
            setMessage("You have already redeemed a code!");
            return;
        }

        // Simulate success
        const newBal = wallet + 10;
        setWallet(newBal);
        localStorage.setItem('mgh_wallet', newBal.toString());
        localStorage.setItem('mgh_redeemed_code', inputCode);
        setMessage("Success! ₹10 added to wallet.");
    };

    return (
        <div className="min-h-screen pt-4 px-4 pb-20">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="bg-gray-800 p-2 rounded-lg text-yellow-400">←</button>
                <h1 className="text-xl font-bold text-yellow-400">Refer & Earn</h1>
            </div>

            <Card className="mb-6 text-center border-yellow-400/30">
                <h2 className="text-gray-400 text-sm uppercase tracking-widest mb-2">Wallet Balance</h2>
                <div className="text-5xl font-black text-white">₹{wallet}</div>
                <p className="text-xs text-gray-500 mt-2">Use balance for discounts on next order</p>
            </Card>

            <div className="space-y-6">
                <Card>
                    <h3 className="font-bold mb-2 text-yellow-400">Your Referral Code</h3>
                    <div className="bg-gray-900 border border-gray-700 border-dashed rounded-lg p-4 text-center">
                        <span className="text-2xl font-mono font-bold tracking-widest select-all">{myCode}</span>
                    </div>
                    <p className="text-xs text-center mt-2 text-gray-400">Share with friends. Both get ₹10!</p>
                </Card>

                <div className="text-center py-2">
                    <p className="text-xs text-gray-500 mb-2">Watch Ad to unlock bonus?</p>
                    <div className="bg-gray-800 p-2 rounded border border-gray-700 inline-block">
                        <span className="text-xs text-yellow-600">Rewarded Ad: {ADMOB_REWARDED_ID.substring(0,10)}...</span>
                    </div>
                </div>

                <Card>
                    <h3 className="font-bold mb-2">Enter Referral Code</h3>
                    <div className="flex gap-2">
                        <input 
                            value={inputCode}
                            onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                            placeholder="MGHXXXXX"
                            className="bg-gray-900 border border-gray-700 rounded px-3 py-2 w-full font-mono uppercase"
                        />
                        <Button onClick={handleRedeem} className="whitespace-nowrap">Apply</Button>
                    </div>
                    {message && <p className={`text-xs mt-2 ${message.includes('Success') ? 'text-green-400' : 'text-red-400'}`}>{message}</p>}
                </Card>
            </div>
            
             <div className="fixed bottom-0 w-full left-0 z-10">
                <AdBanner />
            </div>
        </div>
    );
};

export default ReferEarnPage;
