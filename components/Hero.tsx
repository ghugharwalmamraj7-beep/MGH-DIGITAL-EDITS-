
import React from 'react';

const Hero: React.FC = () => {
    return (
        <div className="text-center py-16">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">
                    1500+ Fonts | 500+ PSD
                </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                Plus 1000+ Hindi & English Calligraphy Fonts to elevate your creative projects.
            </p>
        </div>
    );
};

export default Hero;
