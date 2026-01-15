
import React from 'react';
import { Search } from 'lucide-react';

export const GlossaryHeader = () => {
    return (
        <div className="bg-startup-bg border-b border-gray-200 py-16 text-center relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 relative z-10">
                <h1 className="text-4xl md:text-5xl font-bold text-startup-text mb-4 tracking-tight">
                    Glosario Startup
                </h1>
                <p className="text-lg md:text-xl text-startup-text-light mb-8 max-w-2xl mx-auto">
                    Aprende los términos clave del ecosistema emprendedor. Desde Ángel Inversionista hasta Venture Capital.
                </p>

                {/* Search Bar Placeholder - Functional enhancement */}
                <div className="relative max-w-xl mx-auto">
                    <input
                        type="text"
                        placeholder="Buscar término..."
                        className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-300 shadow-sm focus:ring-2 focus:ring-startup-teal focus:border-transparent outline-none transition-all"
                    />
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
            </div>

            {/* Decorative background elements could go here */}
        </div>
    );
};
