import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { OrderType } from '../types';

interface SubscriptionProps {
    onSubscribe: (orderType: OrderType, amount: number, details: string) => void;
}

const Subscriptions: React.FC<SubscriptionProps> = ({ onSubscribe }) => {
    return (
        <div className="mt-16 py-12">
            <div className="text-center mb-12">
                <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center shadow-lg mx-auto mb-4">
                    <span className="text-yellow-400 font-bold text-3xl">MGH</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-2">
                    Unlock Premium Editing Power ✨
                </h2>
                <p className="text-lg text-gray-400">
                    Create | Customize | Download — Powered by MGH DIGITAL EDITS
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Basic Plan */}
                <Card className="flex flex-col text-center border-2 border-transparent hover:border-yellow-400/50 transition-all duration-300 p-8">
                    <h3 className="text-2xl font-bold">Basic Plan</h3>
                    <p className="text-5xl font-extrabold my-4">₹49<span className="text-xl font-normal text-gray-400">/month</span></p>
                    <ul className="space-y-3 text-gray-300 text-left px-4 flex-grow mb-6">
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Access to all customizable templates</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Full HD download option after editing</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Automatic watermark "MGH DIGITAL EDITS" overlay on designs</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Priority email support</li>
                    </ul>
                    <Button onClick={() => onSubscribe(OrderType.Subscription, 49, `Basic Plan - 1 Month`)} className="mt-auto w-full" variant='secondary'>
                        Subscribe Now – ₹49/month
                    </Button>
                </Card>
                
                {/* Pro Plan */}
                <Card className="flex flex-col text-center border-2 border-yellow-400 shadow-2xl shadow-yellow-500/20 relative p-8 animate-pulse-glow">
                    <style>{`.animate-pulse-glow { animation: pulse-glow 3s infinite ease-in-out; } @keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 10px rgba(255, 214, 0, 0.2), 0 0 20px rgba(255, 214, 0, 0.1); } 50% { box-shadow: 0 0 20px rgba(255, 214, 0, 0.4), 0 0 40px rgba(255, 214, 0, 0.3); } }`}</style>
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>
                    <h3 className="text-2xl font-bold text-yellow-400">Pro Plan</h3>
                    <p className="text-5xl font-extrabold my-4">₹99<span className="text-xl font-normal text-gray-400">/3 months</span></p>
                    <ul className="space-y-3 text-gray-300 text-left px-4 flex-grow mb-6">
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Access to all customization tools</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Full HD poster download after design</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Remove watermark option (after login)</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> Live customer support (Chat, Audio, Video)</li>
                        <li className="flex items-start gap-3"><span className="text-yellow-400 mt-1">✓</span> "Designing Expert" Certificate after 6 months</li>
                    </ul>
                    <Button onClick={() => onSubscribe(OrderType.Subscription, 99, `Pro Plan - 3 Months`)} className="mt-auto w-full">
                        Subscribe Now – ₹99 / 3 Months
                    </Button>
                </Card>
            </div>
        </div>
    );
};

export default Subscriptions;