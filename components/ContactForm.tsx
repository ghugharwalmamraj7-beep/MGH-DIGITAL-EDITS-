
import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { postToFormspree } from '../services/api';

const ContactForm: React.FC = () => {
    const [status, setStatus] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            const response = await postToFormspree({
                _subject: "New Contact Form Submission from MGH Edits",
                ...formData
            });
            if (response.ok) {
                setStatus('✅ Message sent successfully!');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('⚠️ Failed to send message. Please try again.');
            }
        } catch (error) {
            setStatus('⚠️ An error occurred. Please try again later.');
        }
    };

    return (
        <Card className="mt-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-6 text-yellow-400">Contact Us</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows={4} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"></textarea>
                <div className="flex items-center gap-4">
                    <Button type="submit" className="w-full">Send Message</Button>
                </div>
                {status && <p className="text-center text-sm mt-4">{status}</p>}
            </form>
        </Card>
    );
};

export default ContactForm;
