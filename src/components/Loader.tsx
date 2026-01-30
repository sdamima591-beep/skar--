'use client';

import { useEffect, useState } from 'react';

export function Loader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // تحميل سريع جداً
        setIsLoading(false);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[99999] bg-bg-primary flex items-center justify-center">
            <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-4">
                    sker
                </div>
                <div className="w-12 h-1 bg-neon-purple/30 rounded-full mx-auto overflow-hidden">
                    <div className="h-full bg-neon-purple animate-pulse"></div>
                </div>
            </div>
        </div>
    );
}

export default Loader;
