
import React, { useState, useMemo } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { UPI_VPA, PRICES, FORMSPREE_ENDPOINT } from '../constants';
import AdBanner from '../components/AdBanner';

interface ServicePageProps {
    type: 'followers' | 'subscribers';
    onBack: () => void;
}

const ServicePage: React.FC<ServicePageProps> = ({ type, onBack }) => {
    const isFollowers = type === 'followers';
    const title = isFollowers ? 'Buy Instagram Followers' : 'Buy YouTube Subscribers';
    const unitPrice = isFollowers ? PRICES.followers : PRICES.subscribers;
    const priceLabel = isFollowers ? '₹149 / 1K' : '₹1799 / 1K';
    
    const [formData, setFormData] = useState({
        name: '',
        link: '',
        quantity: isFollowers ? 1000 : 100,
        email: '',
        phone: '',
    });
    const [screenshot, setScreenshot] = useState<File | null>(null);
    const [status, setStatus] = useState<'input' | 'payment' | 'submitting' | 'success' | 'error'>('input');
    
    const totalPrice = Math.ceil(formData.quantity * unitPrice);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleQuantityChange = (val: number) => {
        setFormData(prev => ({ ...prev, quantity: val }));
    };

    const handleProceedToPay = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.link || !formData.quantity || !formData.name) return;
        setStatus('payment');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setScreenshot(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!screenshot) {
            alert("Please upload payment screenshot");
            return;
        }

        setStatus('submitting');

        const data = new FormData();
        data.append('service', title);
        data.append('name', formData.name);
        data.append('link', formData.link);
        data.append('quantity', formData.quantity.toString());
        data.append('total_price', `₹${totalPrice}`);
        data.append('email', formData.email);
        data.append('phone', formData.phone);
        data.append('screenshot', screenshot);
        data.append('_subject', `New Order: ${title} - ₹${totalPrice}`);

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">✅</span>
                </div>
                <h2 className="text-2xl font-bold text-yellow-400 mb-2">Order Received!</h2>
                <p className="text-gray-300 mb-6">Thank you, {formData.name}. We have received your order and payment proof. Updates will be sent to your email/phone.</p>
                <Button onClick={onBack}>Back to Home</Button>
                <div className="fixed bottom-0 w-full left-0">
                    <AdBanner />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20 pt-4 px-4">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="bg-gray-800 p-2 rounded-lg text-yellow-400">
                    ←
                </button>
                <h1 className="text-xl font-bold text-yellow-400">{title}</h1>
            </div>

            {status === 'input' ? (
                <form onSubmit={handleProceedToPay} className="space-y-6 max-w-lg mx-auto">
                    <Card>
                        <div className="text-center mb-6">
                            <p className="text-sm text-gray-400">Current Rate</p>
                            <h2 className="text-3xl font-bold text-white">{priceLabel}</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Your Name</label>
                                <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded p-3 focus:border-yellow-400 outline-none transition-colors" placeholder="Enter your name" />
                            </div>
                            
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">{isFollowers ? 'Instagram Profile Link' : 'YouTube Channel Link'}</label>
                                <input required type="url" name="link" value={formData.link} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded p-3 focus:border-yellow-400 outline-none transition-colors" placeholder="https://..." />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Quantity</label>
                                <input required type="number" name="quantity" value={formData.quantity} onChange={(e) => handleQuantityChange(parseInt(e.target.value))} className="w-full bg-gray-800 border border-gray-700 rounded p-3 focus:border-yellow-400 outline-none transition-colors" min={isFollowers ? 100 : 50} />
                                <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar">
                                    {[100, 500, 1000, 2000, 5000].map(q => (
                                        <button key={q} type="button" onClick={() => handleQuantityChange(q)} className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${formData.quantity === q ? 'bg-yellow-400 text-black' : 'bg-gray-800 text-gray-400'}`}>
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-4 bg-yellow-400/10 rounded-lg border border-yellow-400/20 flex justify-between items-center">
                                <span className="text-gray-300">Total Price</span>
                                <span className="text-2xl font-bold text-yellow-400">₹{totalPrice}</span>
                            </div>

                            <Button type="submit" className="w-full">Proceed to Pay</Button>
                        </div>
                    </Card>
                </form>
            ) : (
                <div className="space-y-6 max-w-lg mx-auto">
                    <Card>
                        <h3 className="text-xl font-bold text-center mb-4">Complete Payment</h3>
                        <div className="flex justify-center mb-4">
                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${UPI_VPA}&pn=MGH%20BOOST&am=${totalPrice}&cu=INR`} alt="QR" className="rounded-lg border-4 border-white" />
                        </div>
                        <div className="text-center mb-6">
                            <p className="text-gray-400 text-sm mb-1">Pay <span className="text-white font-bold">₹{totalPrice}</span> to UPI ID</p>
                            <div className="bg-gray-800 p-3 rounded-lg flex items-center justify-between gap-2 cursor-pointer" onClick={() => navigator.clipboard.writeText(UPI_VPA)}>
                                <span className="font-mono text-yellow-400">{UPI_VPA}</span>
                                <span className="text-xs bg-gray-700 px-2 py-1 rounded">Copy</span>
                            </div>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4 border-t border-gray-700 pt-6">
                            <h4 className="font-semibold text-sm text-gray-300">Enter Payment Details</h4>
                            <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Registered Email" className="w-full bg-gray-800 border border-gray-700 rounded p-3" />
                            <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="w-full bg-gray-800 border border-gray-700 rounded p-3" />
                            
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Upload Payment Screenshot *</label>
                                <input required type="file" accept="image/*" onChange={handleFileChange} className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-400 file:text-black hover:file:bg-yellow-300" />
                            </div>

                            <div className="flex gap-3 mt-6">
                                <Button type="button" variant="secondary" onClick={() => setStatus('input')} className="flex-1">Back</Button>
                                <Button type="submit" className="flex-1" disabled={status === 'submitting'}>
                                    {status === 'submitting' ? 'Submitting...' : 'Submit Order'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
            
            <div className="fixed bottom-0 w-full left-0 z-10">
                <AdBanner />
            </div>
        </div>
    );
};

export default ServicePage;
