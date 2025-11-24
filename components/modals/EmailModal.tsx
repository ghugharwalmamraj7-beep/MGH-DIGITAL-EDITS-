
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Order, OrderType } from '../../types';
import { postToFormspree } from '../../services/api';
import { DRIVE_LINKS } from '../../constants';

interface EmailModalProps {
    isOpen: boolean;
    onClose: () => void;
    order?: Omit<Order, 'id' | 'email' | 'status'>;
    onSuccess: (order: Order) => void;
}

const EmailModal: React.FC<EmailModalProps> = ({ isOpen, onClose, order, onSuccess }) => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = async () => {
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            setStatus('Please enter a valid email address.');
            return;
        }
        if (!order) return;

        setStatus('Submitting...');
        
        const newOrder: Order = {
            id: 'ORD-' + Date.now(),
            email,
            status: 'Awaiting Payment',
            ...order,
            ...(order.orderType === OrderType.PremiumPack && { drive_links: DRIVE_LINKS }),
        };

        try {
            const response = await postToFormspree({
                 _subject: `New Order: ${newOrder.details}`,
                ...newOrder 
            });
            if (response.ok) {
                setStatus('✅ Success! Please complete payment. You will receive links via email after verification.');
                onSuccess(newOrder);
            } else {
                setStatus('⚠️ Failed to submit. Please try again.');
            }
        } catch (error) {
            setStatus('⚠️ An error occurred. Please try again.');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">Enter Email to Receive Links</h2>
            <p className="text-gray-400 mb-4">After paying, enter your email. We'll send download links once payment is confirmed.</p>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <div className="flex gap-4 mt-6">
                <Button onClick={handleSubmit} className="flex-1">Submit Email</Button>
                <Button onClick={onClose} variant="secondary" className="flex-1">Cancel</Button>
            </div>
            {status && <p className="text-center text-sm mt-4">{status}</p>}
        </Modal>
    );
};

export default EmailModal;
