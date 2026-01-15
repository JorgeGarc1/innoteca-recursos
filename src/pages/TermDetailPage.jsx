
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import glossaryData from '../data/glossary-full.json';  // Note: We switch to the full data file

export const TermDetailPage = () => {
    const { slug } = useParams();
    const [term, setTerm] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Flatten the categories to find the term by slug
        // We could optimize this by creating a map, but for ~150 items iteration is fine.
        if (glossaryData) {
            let foundTerm = null;
            for (const cat of glossaryData) {
                foundTerm = cat.terms.find(t => t.slug === slug);
                if (foundTerm) break;
            }
            setTerm(foundTerm);
            setLoading(false);
        }
    }, [slug]);

    if (loading) return <div className="p-10 text-center">Cargando...</div>;

    if (!term) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h2 className="text-2xl font-bold text-gray-900">Término no encontrado</h2>
                <Link to="/" className="text-startup-teal hover:underline mt-4">Volver al inicio</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Navigation Bar */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-startup-teal transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Glosario
                    </Link>
                    <span className="text-sm font-semibold text-gray-900 truncate max-w-[200px]">{term.title}</span>
                </div>
            </div>

            <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
                <article>
                    {/* Header Section */}
                    <header className="mb-10 text-center">
                        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
                            {term.title}
                        </h1>

                        {/* Meta info if we had it, typically we scrape just the content */}
                        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
                            <span className="flex items-center"><User className="w-4 h-4 mr-1.5" /> Startupeable</span>
                            {/* Add more meta if extracted */}
                        </div>
                    </header>

                    {/* Featured Image */}
                    {term.featuredImage && (
                        <div className="mb-10 rounded-2xl overflow-hidden shadow-sm">
                            <img src={term.featuredImage} alt={term.title} className="w-full h-auto object-cover" />
                        </div>
                    )}

                    {/* Content Body */}
                    {/* We use the 'prose' class from Tailwind Typography to automatically style the raw HTML */}
                    <div
                        className="prose prose-lg prose-teal mx-auto 
                           prose-headings:font-bold prose-headings:text-gray-900 
                           prose-p:text-gray-600 prose-p:leading-relaxed
                           prose-a:text-startup-teal prose-a:no-underline hover:prose-a:underline
                           prose-strong:text-gray-900
                           prose-img:rounded-xl prose-img:shadow-md"
                        dangerouslySetInnerHTML={{ __html: term.content || '<p>Contenido no disponible.</p>' }}
                    />
                </article>
            </main>
        </div>
    );
};
