
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import AdBanner from '../components/AdBanner';

const OrderStatusPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [submitted, setSubmitted] = useState(false);

    const checkStatus = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen pt-4 px-4 pb-20">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="bg-gray-800 p-2 rounded-lg text-yellow-400">←</button>
                <h1 className="text-xl font-bold text-yellow-400">Order Status</h1>
            </div>

            {submitted ? (
                <Card className="text-center py-10">
                    <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <h2 className="text-xl font-bold mb-2">Status: Received</h2>
                    <p className="text-gray-400">Your order has been received. You will get updates on WhatsApp/Email shortly.</p>
                    <Button onClick={() => setSubmitted(false)} variant="secondary" className="mt-6">Check Another</Button>
                </Card>
            ) : (
                <Card>
                    <form onSubmit={checkStatus} className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400">Order ID</label>
                            <input required placeholder="e.g. MGH-IN-12345" className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400">Email</label>
                            <input required type="email" placeholder="Registered Email" className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400">Phone</label>
                            <input required type="tel" placeholder="Registered Phone" className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white" />
                        </div>
                        <Button type="submit" className="w-full mt-2">Check Status</Button>
                    </form>
                </Card>
            )}

            <div className="fixed bottom-0 w-full left-0 z-10">
                <AdBanner />
            </div>
        </div>
    );
};

export default OrderStatusPage;
