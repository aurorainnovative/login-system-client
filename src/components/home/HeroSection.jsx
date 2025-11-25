import React from 'react';

const HeroSection = () => {
    return (
        <>
            <section className="bg-linear-to-r from-white via-sky-50 to-slate-50">
                <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7">
                            <p className="inline-block px-3 py-1 text-sm font-medium bg-sky-100 text-sky-800 rounded-full mb-4">
                                Latest posts · Curated picks
                            </p>

                            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                                Stories, guides, and ideas for curious developers
                            </h1>

                            <p className="text-slate-600 text-lg sm:text-xl mb-6">
                                Dive into in-depth tutorials, thought pieces, and concise tips from authors around the world. Fresh content every week to help you build better products.
                            </p>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-3 sm:space-y-0 mb-6">
                                <a
                                    href="/posts"
                                    className="inline-flex items-center justify-center px-5 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-md font-medium shadow-sm"
                                >
                                    Read latest
                                </a>

                                <a
                                    href="/categories"
                                    className="inline-flex items-center justify-center px-5 py-3 border border-slate-200 bg-white text-slate-700 rounded-md hover:bg-slate-50"
                                >
                                    Browse categories
                                </a>
                            </div>

                            <form className="w-full max-w-lg" role="search" aria-label="Search articles">
                                <label htmlFor="search" className="sr-only">Search articles</label>
                                <div className="relative">
                                    <svg
                                        className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                                    </svg>
                                    <input
                                        id="search"
                                        name="search"
                                        type="search"
                                        placeholder="Search articles, tags, authors..."
                                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-400"
                                    />
                                </div>
                            </form>

                            <ul className="mt-6 flex flex-wrap gap-2">
                                <li className="text-sm text-slate-600">Popular:</li>
                                <li><a href="/tag/react" className="text-sm text-sky-600 hover:underline">React</a></li>
                                <li><a href="/tag/js" className="text-sm text-sky-600 hover:underline">JavaScript</a></li>
                                <li><a href="/tag/tutorials" className="text-sm text-sky-600 hover:underline">Tutorials</a></li>
                                <li><a href="/tag/product" className="text-sm text-sky-600 hover:underline">Product</a></li>
                            </ul>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="w-full bg-linear-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg">
                                <div className="mx-auto max-w-md">
                                    <svg
                                        className="w-full h-48 object-cover mb-6"
                                        viewBox="0 0 800 500"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <rect width="800" height="500" rx="24" fill="url(#g)"/>
                                        <g opacity="0.95">
                                            <path d="M120 360c60-80 180-120 300-90s220 110 260 150v80H0v-80c40-40 120-100 120-100z" fill="#E0F2FE"/>
                                            <circle cx="160" cy="160" r="48" fill="#BAE6FD"/>
                                            <circle cx="320" cy="100" r="28" fill="#7DD3FC"/>
                                            <rect x="420" y="140" width="200" height="18" rx="9" fill="#38BDF8"/>
                                            <rect x="420" y="180" width="140" height="12" rx="6" fill="#60A5FA"/>
                                        </g>
                                        <defs>
                                            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                                                <stop offset="0" stopColor="#ffffff"/>
                                                <stop offset="1" stopColor="#f1f5f9"/>
                                            </linearGradient>
                                        </defs>
                                    </svg>

                                    <div className="space-y-3">
                                        <h3 className="text-lg font-semibold text-slate-800">Featured: Building a performant blog</h3>
                                        <p className="text-sm text-slate-600">
                                            Practical techniques for optimizing rendering, images, and delivery so your content reaches readers faster.
                                        </p>

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium">JS</div>
                                                <div className="text-sm">
                                                    <div className="text-slate-800 font-medium">Alex Morgan</div>
                                                    <div className="text-slate-500">Nov 10 · 6 min read</div>
                                                </div>
                                            </div>

                                            <a href="/posts/featured" className="text-sky-600 text-sm font-medium hover:underline">Read article →</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>  
                </div>
            </section>
        </>
    );
};

export default HeroSection;