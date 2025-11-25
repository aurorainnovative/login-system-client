import React from 'react';
import { Link } from 'react-router-dom';

const navlinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
]

const Navbar = () => {
    const isLogin = true;
    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center space-x-3">
                        <svg className="h-8 w-8 text-indigo-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2L3 7v7c0 5 4 9 9 9s9-4 9-9V7l-9-5z" />
                        </svg>
                        <div>
                            <div className="text-lg font-semibold text-gray-900">MyBlog</div>
                            <div className="text-xs text-gray-500 hidden sm:block">Thoughts, tutorials & stories</div>
                        </div>
                    </Link>

                    {/* Desktop links */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        {
                            navlinks.map((n) => <Link key={n.name} to={n.path} className="text-gray-700 hover:text-indigo-600 px-2 py-1">{n.name}</Link>)
                        }
                    </div>

                    {/* Desktop actions */}
                    <div className="hidden md:flex md:items-center md:space-x-3">
                        {isLogin && <Link to="/new" className="inline-flex items-center px-3 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700">
                            New Post
                        </Link>}
                        <Link to="/login" className="text-sm text-gray-700 hover:text-indigo-600">Sign in</Link>
                    </div>

                    {/* Mobile menu (details/summary for no-JS toggle) */}
                    <div className="md:hidden">
                        <details className="relative">
                            <summary className="list-none flex items-center justify-center w-10 h-10 rounded-md text-gray-700 hover:bg-gray-100 cursor-pointer" aria-label="Open menu">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </summary>

                            <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-20">
                                <div className="px-4 py-3 space-y-1">
                                    <a href="/" className="block text-gray-700 hover:bg-gray-50 px-2 py-2 rounded">Home</a>
                                    <a href="/about" className="block text-gray-700 hover:bg-gray-50 px-2 py-2 rounded">About</a>
                                    <a href="/posts" className="block text-gray-700 hover:bg-gray-50 px-2 py-2 rounded">Blog</a>
                                    <a href="/contact" className="block text-gray-700 hover:bg-gray-50 px-2 py-2 rounded">Contact</a>
                                    <a href="/new" className="block text-white bg-indigo-600 hover:bg-indigo-700 px-2 py-2 rounded text-center">New Post</a>
                                    <a href="/login" className="block text-gray-700 hover:bg-gray-50 px-2 py-2 rounded">Sign in</a>
                                </div>
                            </div>
                        </details>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;