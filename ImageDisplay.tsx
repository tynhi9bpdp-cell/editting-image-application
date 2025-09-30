import React from 'react';

interface ImageDisplayProps {
    title: string;
    imageUrl?: string;
    isLoading?: boolean;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false }) => {
    return (
        <div className="flex flex-col items-center">
            <h3 className="text-lg font-semibold text-brand-text-secondary mb-3">{title}</h3>
            <div className="w-full aspect-square bg-brand-bg rounded-lg flex items-center justify-center overflow-hidden border border-brand-secondary">
                {isLoading ? (
                     <div className="flex flex-col items-center text-brand-text-secondary">
                        <svg className="animate-spin h-8 w-8 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                         <p className="mt-2 text-sm">Generating...</p>
                    </div>
                ) : imageUrl ? (
                    <img src={imageUrl} alt={title} className="w-full h-full object-contain" />
                ) : (
                    <p className="text-brand-text-secondary text-sm">
                        Your result will appear here
                    </p>
                )}
            </div>
        </div>
    );
};

export default ImageDisplay;