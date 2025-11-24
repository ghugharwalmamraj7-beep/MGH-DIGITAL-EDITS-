
import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { UPI_VPA } from '../constants';

interface PremiumPackCardProps {
    onBuyNow: () => void;
}

const PremiumPackCard: React.FC<PremiumPackCardProps> = ({ onBuyNow }) => {
    
    const copyUpiId = () => {
        navigator.clipboard.writeText(UPI_VPA).then(() => {
            alert('UPI ID Copied!');
        }).catch(err => {
            console.error('Failed to copy UPI ID: ', err);
            alert('Failed to copy.');
        });
    };

    return (
        <Card className="flex flex-col gap-4">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-yellow-400">Premium Pack</h2>
                <p className="text-5xl font-extrabold mt-2 mb-1">Only ₹99</p>
                <p className="text-gray-400">One-time payment</p>
            </div>
            <Button onClick={onBuyNow} className="w-full text-lg">
                Buy Now
            </Button>
            <div className="text-center mt-4">
                <p className="text-sm font-semibold mb-2">Or Scan QR Code</p>
                <div className="flex justify-center">
                    <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=${UPI_VPA}&pn=MGH%20DIGITAL%20EDITS&am=99&cu=INR`}
                        alt="UPI QR Code"
                        className="p-2 bg-white rounded-lg"
                    />
                </div>
                <button onClick={copyUpiId} className="text-xs text-yellow-400 hover:text-yellow-300 mt-3">
                    Copy UPI ID: {UPI_VPA}
                </button>
            </div>
        </Card>
    );
};

export default PremiumPackCard;
