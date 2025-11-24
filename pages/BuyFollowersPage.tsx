import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { User, Order, OrderType } from '../types';
import { UPI_VPA } from '../constants';
import { postToFormspree } from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

type ServiceType = 'instagram' | 'youtube';

interface FaqItemProps {
  question: string;
  children: React.ReactNode;
}

// FIX: Corrected typo in type annotation from FqItemProps to FaqItemProps
const FaqItem: React.FC<FaqItemProps> = ({ question, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full text-left py-4 flex justify-between items-center group transition-colors">
        <span className="font-semibold group-hover:text-yellow-400">{question}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
      {isOpen && <div className="pb-4 pt-2 text-gray-300 text-sm">{children}</div>}
    </div>
  );
};

interface BuyFollowersPageProps {
    user: User | null;
    onSaveOrder: (order: Order) => void;
    onUpdateOrder: (orderId: string, updates: Partial<Order>) => void;
    onBack: () => void;
}

const DISCOUNT_CODES: { [key: string]: { type: 'percentage' | 'flat'; value: number } } = {
    'DIWALI88': { type: 'percentage', value: 12 },
    'WELCOME10': { type: 'percentage', value: 10 },
    'SAVE50': { type: 'flat', value: 50 },
};

const BuyFollowersPage: React.FC<BuyFollowersPageProps> = ({ user, onSaveOrder, onUpdateOrder, onBack }) => {
    const [activeTab, setActiveTab] = useState<ServiceType>('instagram');
    const [quantity, setQuantity] = useState(1000);
    const [customQuantity, setCustomQuantity] = useState('');
    const [profileLink, setProfileLink] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [email, setEmail] = useState(user?.email || '');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [orderStatus, setOrderStatus] = useState<'idle' | 'created' | 'error'>('idle');
    const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
    const [isProofModalOpen, setProofModalOpen] = useState(false);
    const [txnId, setTxnId] = useState('');
    const [proofStatus, setProofStatus] = useState('');
    
    const [discountCode, setDiscountCode] = useState('');
    const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; discount: number } | null>(null);
    const [discountMessage, setDiscountMessage] = useState('');

    const PRICES = { instagram: 0.169, youtube: 0.169 };
    const unitPrice = PRICES[activeTab];
    const basePrice = useMemo(() => Math.round(quantity * unitPrice), [quantity, unitPrice]);
    const totalPrice = useMemo(() => {
        if (appliedDiscount) {
            return Math.max(0, basePrice - appliedDiscount.discount);
        }
        return basePrice;
    }, [basePrice, appliedDiscount]);

    useEffect(() => {
        setAppliedDiscount(null);
        setDiscountMessage('');
        setDiscountCode('');
    }, [activeTab, quantity]);

    const handleQuantityChipClick = (qty: number) => {
        setQuantity(qty);
        setCustomQuantity('');
    };

    const handleCustomQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setCustomQuantity(val);
        const numVal = parseInt(val, 10);
        if (!isNaN(numVal) && numVal > 0) {
            setQuantity(numVal);
        } else if (val === '') {
            setQuantity(1000); // Default back if empty
        }
    };
    
    const validate = useCallback(() => {
        const newErrors: { [key: string]: string } = {};
        if (!profileLink.trim()) {
            newErrors.profileLink = 'Profile or Channel link is required.';
        } else {
             if (!profileLink.startsWith('http://') && !profileLink.startsWith('https://')) {
                newErrors.profileLink = 'Please enter a full, valid URL (e.g., https://...).';
            } else {
                try {
                    new URL(profileLink);
                } catch (_) {
                    newErrors.profileLink = 'Please enter a valid URL.';
                }
            }
        }
        if (quantity < 100) {
             newErrors.quantity = 'Minimum quantity is 100.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [profileLink, quantity]);

    const handleApplyDiscount = () => {
        const code = discountCode.toUpperCase().trim();
        if (!code) {
            setDiscountMessage('Please enter a discount code.');
            return;
        }
        const discountData = DISCOUNT_CODES[code];

        if (discountData) {
            let discountValue = 0;
            if (discountData.type === 'percentage') {
                discountValue = Math.round(basePrice * (discountData.value / 100));
            } else {
                discountValue = discountData.value;
            }
            
            if (basePrice - discountValue < 1) {
                setDiscountMessage('Discount is too high for this order amount.');
                setAppliedDiscount(null);
                return;
            }

            setAppliedDiscount({ code, discount: discountValue });
            setDiscountMessage('');
        } else {
            setAppliedDiscount(null);
            setDiscountMessage('Invalid discount code.');
        }
    };

    const handleSubmit = async () => {
        if (!validate()) return;
        setOrderStatus('idle');

        const orderId = `MGH-${activeTab.slice(0,2).toUpperCase()}-${Date.now()}`;
        const orderType = activeTab === 'instagram' ? OrderType.InstagramFollowers : OrderType.YouTubeSubscribers;
        
        const newOrder: Order = {
            id: orderId,
            userId: user?.uid || null,
            orderType,
            quantity,
            amount: totalPrice,
            profileLink,
            customerName,
            email,
            notes,
            details: `${quantity} ${orderType}`,
            upi_vpa: UPI_VPA,
            timestamp: new Date().toISOString(),
            status: 'Awaiting Payment',
            discountCode: appliedDiscount?.code,
            discountAmount: appliedDiscount?.discount,
        };

        try {
            await postToFormspree({ _subject: `New Order: ${orderType} (${orderId})`, ...newOrder });
        } catch (e) {
            console.error("Formspree submission failed, but proceeding to payment.", e);
        }

        onSaveOrder(newOrder);
        setCreatedOrder(newOrder);
        setOrderStatus('created');

        const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_VPA)}&pn=MGH%20DIGITAL%20EDITS&am=${totalPrice}&cu=INR&tn=${encodeURIComponent(orderId)}`;
        try {
            window.location.href = upiLink;
        } catch(e) {
            console.warn("UPI deep-link failed. This is expected on desktop.");
        }
    };
    
    const handleSubmitProof = async () => {
        if (!createdOrder || !txnId.trim()) {
            setProofStatus("Transaction ID is required.");
            return;
        }
        setProofStatus("Submitting...");
        try {
            await postToFormspree({
                _subject: `Payment Proof Submitted for ${createdOrder.id}`,
                orderId: createdOrder.id,
                transactionId: txnId
            });
            onUpdateOrder(createdOrder.id, { status: 'Processing', txnId });
            setProofStatus("✅ Proof submitted successfully!");
            setTimeout(() => setProofModalOpen(false), 2000);
        } catch (e) {
            setProofStatus("⚠️ Submission failed. Please try again or contact support.");
        }
    };

    const renderOrderForm = () => (
        <Card className="flex-grow">
            <div className="flex border-b border-white/10 mb-6">
                <button onClick={() => setActiveTab('instagram')} className={`py-3 px-6 font-bold transition-colors ${activeTab === 'instagram' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>Instagram Followers</button>
                <button onClick={() => setActiveTab('youtube')} className={`py-3 px-6 font-bold transition-colors ${activeTab === 'youtube' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>YouTube Subscribers</button>
            </div>
            
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Quantity</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {[1000, 5000, 10000].map(qty => (
                            <button key={qty} onClick={() => handleQuantityChipClick(qty)} className={`px-4 py-2 text-sm rounded-full transition-colors ${quantity === qty && !customQuantity ? 'bg-yellow-400 text-black font-bold' : 'bg-white/10'}`}>
                                {qty/1000}k
                            </button>
                        ))}
                    </div>
                    <input type="number" placeholder="Custom quantity" value={customQuantity} onChange={handleCustomQuantityChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                    {errors.quantity && <p className="text-red-400 text-xs mt-1">{errors.quantity}</p>}
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">{activeTab === 'instagram' ? 'Instagram Username or Profile Link' : 'YouTube Channel Link'}</label>
                    <input type="text" value={profileLink} onChange={e => setProfileLink(e.target.value)} placeholder={activeTab === 'instagram' ? 'https://instagram.com/username' : 'https://youtube.com/channel/UC...'} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                    {errors.profileLink && <p className="text-red-400 text-xs mt-1">{errors.profileLink}</p>}
                </div>
                
                <div className="border-t border-white/10 pt-4 space-y-2">
                    <label className="block text-sm font-medium text-gray-400">Discount Code</label>
                    {appliedDiscount ? (
                        <div className="flex justify-between items-center bg-green-500/10 p-2 rounded-lg">
                            <p className="text-green-300 text-sm font-semibold">{`Code '${appliedDiscount.code}' applied! (-₹${appliedDiscount.discount})`}</p>
                            <button 
                                onClick={() => {
                                    setAppliedDiscount(null);
                                    setDiscountCode('');
                                    setDiscountMessage('');
                                }}
                                className="text-xs text-gray-400 hover:text-white"
                            >
                                Remove
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    value={discountCode}
                                    onChange={e => setDiscountCode(e.target.value)}
                                    placeholder="Enter code" 
                                    className="flex-grow bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                />
                                <Button 
                                    onClick={handleApplyDiscount} 
                                    variant="secondary"
                                >
                                    Apply
                                </Button>
                            </div>
                            {discountMessage && (
                                <p className="text-xs mt-1 text-red-400">
                                    {discountMessage}
                                </p>
                            )}
                        </>
                    )}
                </div>

                <div>
                    <div className="text-gray-400 text-sm">Unit Price: ₹{unitPrice}</div>
                    {appliedDiscount ? (
                        <div className="flex items-baseline gap-3">
                            <span className="text-gray-400 text-2xl line-through">₹{basePrice}</span>
                            <span className="text-white text-3xl font-bold">Total: ₹{totalPrice}</span>
                        </div>
                    ) : (
                        <div className="text-white text-3xl font-bold">Total: ₹{totalPrice}</div>
                    )}
                </div>

                <div className="border-t border-white/10 pt-4 space-y-4">
                    <p className="text-sm text-gray-400">(Optional details)</p>
                    <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Your Name" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your Email" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
                    <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Delivery Notes" rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"></textarea>
                </div>

                <Button onClick={handleSubmit} className="w-full text-lg">Proceed to Pay ₹{totalPrice}</Button>
            </div>
        </Card>
    );

    const renderConfirmation = () => (
        <Card className="text-center">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">✅ Order Created Successfully!</h3>
            <p className="text-gray-300 mb-2">Your Order ID is: <strong className="text-white">{createdOrder?.id}</strong></p>
            <p className="text-gray-400 mb-6">Please complete your payment of <strong className="text-white">₹{createdOrder?.amount}</strong> using the UPI QR code or your mobile UPI app.</p>
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=${UPI_VPA}&pn=MGH%20DIGITAL%20EDITS&am=${createdOrder?.amount}&cu=INR&tn=${createdOrder?.id}`} alt="UPI QR Code" className="p-2 bg-white rounded-lg mx-auto" />
            <p className="text-xs mt-2 text-gray-400">Scan to Pay</p>
            <Button onClick={() => setProofModalOpen(true)} className="w-full mt-6">I Paid - Submit Proof</Button>
            <button onClick={() => setOrderStatus('idle')} className="text-sm text-yellow-400 mt-4">Place Another Order</button>
        </Card>
    );

    return (
        <div>
            {/* Header */}
            <header className="container mx-auto px-4 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center shadow-lg cursor-pointer" onClick={onBack}>
                        <span className="text-yellow-400 font-bold text-2xl">MGH</span>
                    </div>
                    <div className="text-center flex-grow">
                        <h1 className="text-xl sm:text-2xl font-bold text-yellow-400 tracking-wider">Buy Followers & YouTube Subscribers</h1>
                        <p className="text-xs text-gray-400 hidden sm:block">Fast • Quality • Non-drop • Start within 1 hour</p>
                    </div>
                </div>
                 <a href="mailto:mghedits@gmail.com" className="bg-white/10 p-3 rounded-full hover:bg-white/20">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                 </a>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left Column */}
                    <div className="space-y-8">
                        <Card>
                            <h3 className="text-xl font-bold mb-4 text-center">Scan QR to Pay</h3>
                             <img src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=${UPI_VPA}&pn=MGH%20DIGITAL%20EDITS&am=${totalPrice}&cu=INR`} alt="UPI QR Code" className="p-2 bg-white rounded-lg mx-auto" />
                            <p className="text-center mt-2 text-sm text-gray-400">UPI ID: {UPI_VPA}</p>
                        </Card>
                         <Card>
                            <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
                            <FaqItem question="How long does delivery take?">Delivery starts within 1 hour of payment confirmation and completes based on the quantity ordered. Smaller orders are typically finished within 24 hours.</FaqItem>
                            <FaqItem question="Will the followers/subscribers drop?">We provide high-quality, non-drop services. We also offer a 30-day refill guarantee in the rare case of any drops.</FaqItem>
                            <FaqItem question="Is this safe? Do you need my password?">This is 100% safe. We **never** ask for your password. We only need your public username or channel link to deliver the service.</FaqItem>
                            <FaqItem question="What is the refund policy?">Refunds are issued only if we fail to deliver the order within the promised timeframe. No refunds are provided for incorrect links submitted by the user.</FaqItem>
                        </Card>
                        <Card>
                             <h3 className="text-xl font-bold mb-4">Terms of Service</h3>
                             <ul className="space-y-3 text-sm text-gray-300">
                                <li className="flex items-start gap-3">
                                    <svg className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span>Ensure your account/channel is public.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span>Do not change your username/handle during the campaign.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span>Do not use any other growth service simultaneously.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span>Orders are final once placed. Please double-check your link.</span>
                                </li>
                             </ul>
                        </Card>
                    </div>

                    {/* Right Column */}
                    <div>
                        {orderStatus === 'created' ? renderConfirmation() : renderOrderForm()}
                    </div>
                </div>
            </main>
            
             <Modal isOpen={isProofModalOpen} onClose={() => setProofModalOpen(false)}>
                <h2 className="text-2xl font-bold text-yellow-400 mb-2">Submit Payment Proof</h2>
                <p className="text-gray-400 mb-4">Enter your UPI Transaction ID to help us verify your payment faster.</p>
                <input type="text" value={txnId} onChange={(e) => setTxnId(e.target.value)} placeholder="Transaction ID (e.g., T123...)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                <Button onClick={handleSubmitProof} className="w-full mt-6">Submit Proof</Button>
                {proofStatus && <p className="text-center text-sm mt-4">{proofStatus}</p>}
            </Modal>
        </div>
    );
};

export default BuyFollowersPage;