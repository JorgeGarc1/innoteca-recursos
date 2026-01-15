
import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Handshake, Gauge, TrendingUp, Box, FileText, Map } from 'lucide-react';

// Map icon classes from font-awesome (source) to Lucide components
const iconMap = {
    'kb-topic__box-icon fa fa-rocket': Rocket,
    'kb-topic__box-icon fa fa-handshake-o': Handshake,
    'kb-topic__box-icon fa fa-tachometer': Gauge,
    'kb-topic__box-icon fa fa-signal': TrendingUp,
    'kb-topic__box-icon fa fa-cogs': Box,
    'kb-topic__box-icon fa fa-paste': FileText,
    'kb-topic__box-icon fa fa-map-o': Map
};

// Fallback icon
const DefaultIcon = Box;

export const CategoryGrid = ({ categories }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => {
                // Lucide icon selection
                let IconComponent = DefaultIcon;
                // Simple heuristic matching
                if (cat.iconClass.includes('rocket')) IconComponent = Rocket;
                else if (cat.iconClass.includes('handshake')) IconComponent = Handshake;
                else if (cat.iconClass.includes('tachometer')) IconComponent = Gauge;
                else if (cat.iconClass.includes('signal')) IconComponent = TrendingUp;
                else if (cat.iconClass.includes('cogs')) IconComponent = Box;
                else if (cat.iconClass.includes('paste')) IconComponent = FileText;
                else if (cat.iconClass.includes('map')) IconComponent = Map;

                return (
                    <Link
                        key={cat.id}
                        to={`/category/${cat.id}`}
                        className="group block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="flex flex-col h-full">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 flex items-center justify-center bg-startup-teal/10 rounded-lg text-startup-teal group-hover:bg-startup-teal group-hover:text-white transition-colors duration-300">
                                    <IconComponent size={24} />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-startup-text mb-2 group-hover:text-startup-teal transition-colors">
                                {cat.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-auto">
                                {cat.count || `${cat.terms.length} artículos`}
                            </p>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
};
