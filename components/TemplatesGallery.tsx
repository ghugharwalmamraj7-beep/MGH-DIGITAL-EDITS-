import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { TEMPLATES_DATA } from '../constants';
import { Template } from '../types';

interface TemplateCardProps {
    template: Template;
    isSubscribed: boolean;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, isSubscribed }) => {
    const handleEditClick = () => {
        if (isSubscribed) {
            alert(`Editor for "${template.title}" would open. As a subscriber, you can download in Full HD (Pro plan can remove watermark).`);
        } else {
            alert(`Editor for "${template.title}" would open. Subscribe to download in Full HD.`);
        }
    };

    return (
        <div className="bg-gray-900/50 rounded-xl overflow-hidden group relative border border-white/10">
            <img src={template.img} alt={template.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-100 pointer-events-none">
                <p className="text-white/50 text-2xl font-black -rotate-12 select-none">MGH DIGITAL EDITS</p>
            </div>
            <div className="p-4">
                <h3 className="font-semibold text-white">{template.title}</h3>
                <Button onClick={handleEditClick} variant="secondary" className="w-full mt-3 text-sm py-2">
                    Edit Template
                </Button>
            </div>
        </div>
    );
};

interface TemplatesGalleryProps {
    isSubscribed: boolean;
}

const TemplatesGallery: React.FC<TemplatesGalleryProps> = ({ isSubscribed }) => {
    return (
        <Card>
            <h2 className="text-3xl font-bold mb-6 text-yellow-400">Editable Templates</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {TEMPLATES_DATA.map(template => (
                    <TemplateCard key={template.id} template={template} isSubscribed={isSubscribed} />
                ))}
            </div>
        </Card>
    );
};

export default TemplatesGallery;
