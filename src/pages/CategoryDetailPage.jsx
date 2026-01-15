
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ExternalLink } from 'lucide-react';
import glossaryData from '../data/glossary.json';

export const CategoryDetailPage = () => {
    const { id } = useParams();
    const category = glossaryData.find(c => c.id.toString() === id);

    if (!category) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900">Categoría no encontrada</h2>
                    <Link to="/" className="text-startup-teal hover:underline mt-4 block">Volver al inicio</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <Link to="/" className="inline-flex items-center text-gray-500 hover:text-startup-teal transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Volver al Glosario
                    </Link>
                </div>
            </div>

            <main className="max-w-5xl mx-auto px-4 py-12">
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-startup-text mb-2">
                        {category.title}
                    </h1>
                    <p className="text-gray-500 text-lg">
                        {category.terms.length} términos disponibles en esta categoría.
                    </p>
                </div>

                <div className="space-y-4">
                    {category.terms.map((term, index) => (
                        <article key={index} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                            <h2 className="text-xl font-bold text-startup-text mb-2">
                                {/* Use internal link if slug exists (new data), otherwise fallback to external */}
                                {term.slug ? (
                                    <Link to={`/glosario/${term.slug}`} className="hover:text-startup-teal transition-colors flex items-center group">
                                        {term.title}
                                        <ChevronRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-startup-teal" />
                                    </Link>
                                ) : (
                                    <a href={term.link} target="_blank" rel="noopener noreferrer" className="hover:text-startup-teal transition-colors flex items-center group">
                                        {term.title}
                                        <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-startup-teal" />
                                    </a>
                                )}
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                {term.excerpt}
                            </p>
                        </article>
                    ))}
                </div>
            </main>
        </div>
    );
};
