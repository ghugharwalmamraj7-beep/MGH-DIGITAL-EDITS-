import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { auth } from '../../services/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = async () => {
        setError('');
        setMessage('');
        if (!auth) {
            setError("Firebase is not configured. Login is disabled.");
            return;
        }
        try {
            await signInWithEmailAndPassword(auth, email, password);
            setMessage("Logged in successfully!");
            setTimeout(onClose, 1000);
        } catch (signInError: any) {
            if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
                try {
                    await createUserWithEmailAndPassword(auth, email, password);
                    setMessage("Account created and logged in!");
                    setTimeout(onClose, 1000);
                } catch (signUpError: any) {
                    setError(signUpError.message);
                }
            } else {
                setError(signInError.message);
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">Login or Sign Up</h2>
            <div className="space-y-4">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
            </div>
            <div className="mt-6">
                <Button onClick={handleLogin} className="w-full">Login / Sign Up</Button>
            </div>
            {error && <p className="text-red-400 text-center text-sm mt-4">{error}</p>}
            {message && <p className="text-green-400 text-center text-sm mt-4">{message}</p>}
        </Modal>
    );
};

export default LoginModal;
