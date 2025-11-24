import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';

interface BuyFollowersCtaCardProps {
    onNavigate: () => void;
}

const BuyFollowersCtaCard: React.FC<BuyFollowersCtaCardProps> = ({ onNavigate }) => {
    return (
        <Card className="text-center">
            <h3 className="text-2xl font-bold mb-2 text-yellow-400">Grow Your Socials</h3>
            <p className="text-gray-400 mb-6">Buy Instagram Followers & YouTube Subscribers. Fast, reliable, and non-drop service.</p>
            <Button onClick={onNavigate} className="w-full">
                View Plans & Order
            </Button>
        </Card>
    );
};

export default BuyFollowersCtaCard;
