
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary';
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseClasses = "px-6 py-3 font-bold rounded-xl text-center transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4";

    const variantClasses = {
        primary: "bg-yellow-400 text-black hover:bg-yellow-300 focus:ring-yellow-400/50 shadow-lg shadow-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/40",
        secondary: "bg-white/10 text-gray-200 hover:bg-white/20 focus:ring-white/30 border border-white/20"
    };

    return (
        <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
