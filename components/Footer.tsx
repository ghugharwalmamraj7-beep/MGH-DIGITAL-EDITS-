import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="text-center py-8 mt-12 border-t border-white/10">
             <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} MGH DIGITAL EDITS | Designed with ❤️ by Mamraj Ghugharwal
            </p>
            <p className="text-sm text-gray-500 mt-2">
                Follow us on 
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:underline mx-1">Instagram</a> 
                & 
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:underline mx-1">YouTube</a>
            </p>
        </footer>
    );
};

export default Footer;