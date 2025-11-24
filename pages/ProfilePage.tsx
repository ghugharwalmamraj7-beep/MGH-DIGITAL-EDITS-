
import React, { useState } from 'react';
import { User, Order } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { OWNER_NAME, OWNER_EMAIL, SUPPORT_EMAIL, WEBSITE_URL, INSTAGRAM_URL, FORMSPREE_ENDPOINT } from '../constants';

interface ProfilePageProps {
    user: User | null;
    orders: Order[];
    onBack: () => void;
    isFirebaseConfigured: boolean;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack }) => {
    const [contactStatus, setContactStatus] = useState('');
    const [msg, setMsg] = useState('');

    const handleContact = async (e: React.FormEvent) => {
        e.preventDefault();
        setContactStatus('Sending...');
        try {
            await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ message: msg, _subject: "Support Request from Profile" })
            });
            setContactStatus('Message Sent!');
            setMsg('');
        } catch {
            setContactStatus('Error sending.');
        }
    };

    return (
        <div className="min-h-screen pt-4 px-4 pb-20">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="bg-gray-800 p-2 rounded-lg text-yellow-400">←</button>
                <h1 className="text-xl font-bold text-yellow-400">Profile & Support</h1>
            </div>

            <div className="space-y-6">
                <div className="text-center">
                    <div className="w-24 h-24 bg-gray-800 rounded-full mx-auto mb-4 border-2 border-yellow-400 flex items-center justify-center overflow-hidden">
                         <span className="text-4xl">👨‍💻</span>
                    </div>
                    <h2 className="text-xl font-bold">{OWNER_NAME}</h2>
                    <p className="text-gray-400 text-sm">Owner • MGH DIGITAL EDITS</p>
                    <p className="text-yellow-400 text-xs mt-1">{OWNER_EMAIL}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Button onClick={() => window.open(INSTAGRAM_URL, '_blank')} variant="secondary" className="text-sm py-2">
                        Instagram
                    </Button>
                    <Button onClick={() => window.open(WEBSITE_URL, '_blank')} variant="secondary" className="text-sm py-2">
                        Website
                    </Button>
                </div>

                <Card>
                    <h3 className="font-bold mb-4 border-b border-gray-700 pb-2">Contact Support</h3>
                    <form onSubmit={handleContact} className="space-y-4">
                        <textarea 
                            required 
                            placeholder="Describe your issue..." 
                            value={msg} 
                            onChange={e => setMsg(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded p-3 h-24 text-sm"
                        ></textarea>
                        <Button type="submit" className="w-full">Send Message</Button>
                        {contactStatus && <p className="text-center text-xs text-yellow-400">{contactStatus}</p>}
                    </form>
                    <div className="mt-4 text-center">
                        <p className="text-xs text-gray-500">Or email us directly:</p>
                        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-yellow-400 text-sm">{SUPPORT_EMAIL}</a>
                    </div>
                </Card>
                
                <div className="text-center text-xs text-gray-600 mt-8 pb-8">
                    v2.0.0 • MGH BOOST HUB
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
