
import React from 'react';
import { ADMOB_BANNER_ID } from '../constants';

const AdBanner: React.FC = () => {
    return (
        <div className="w-full bg-gray-900 border-t border-yellow-400/20 p-2 text-center">
             <div className="bg-black/50 border border-gray-700 rounded h-[50px] w-full max-w-[320px] mx-auto flex items-center justify-center relative overflow-hidden">
                <span className="text-xs text-gray-500 font-mono">AdMob Banner: {ADMOB_BANNER_ID.substring(0, 15)}...</span>
                <div className="absolute inset-0 bg-yellow-400/5 pointer-events-none"></div>
             </div>
             <p className="text-[10px] text-gray-600 mt-1">Advertisement</p>
        </div>
    );
};

export default AdBanner;
