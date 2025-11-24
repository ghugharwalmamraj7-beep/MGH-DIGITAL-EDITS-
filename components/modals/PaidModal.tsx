
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { postToFormspree } from '../../services/api';

interface PaidModalProps {
    isOpen: boolean;
    onClose: () => void;
    orderId?: string;
    onSuccess: (orderId: string, txnId: string) => void;
}

const PaidModal: React.FC<PaidModalProps> = ({ isOpen, onClose, orderId, onSuccess }) => {
    const [txnId, setTxnId] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = async () => {
        if (!txnId.trim()) {
            setStatus('Please enter the transaction ID.');
            return;
        }
        if (!orderId) return;

        setStatus('Submitting...');
        try {
            const response = await postToFormspree({
                _subject: `Payment Proof for Order ${orderId}`,
                orderId,
                transactionId: txnId,
                timestamp: new Date().toISOString()
            });
            if (response.ok) {
                setStatus('✅ Proof submitted! We will verify and process your order shortly.');
                onSuccess(orderId, txnId);
                 setTimeout(onClose, 2000);
            } else {
                setStatus('⚠️ Failed to submit. Please contact support.');
            }
        } catch (error) {
            setStatus('⚠️ An error occurred. Please try again.');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">Confirm Your Payment</h2>
            <p className="text-gray-400 mb-4">Please paste your UPI transaction ID for faster verification (optional but recommended).</p>
            <input
                type="text"
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                placeholder="UPI Transaction ID"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <div className="flex gap-4 mt-6">
                <Button onClick={handleSubmit} className="flex-1">I Paid</Button>
                <Button onClick={onClose} variant="secondary" className="flex-1">Close</Button>
            </div>
            {status && <p className="text-center text-sm mt-4">{status}</p>}
        </Modal>
    );
};

export default PaidModal;
