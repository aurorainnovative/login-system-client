
const NotFoundPage = () => {
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-lg w-full text-center">
            <div className="mx-auto mb-6 w-28 h-28 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                <svg className="w-12 h-12 text-indigo-600 dark:text-indigo-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>

            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-2">404</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Oops — the page you’re looking for doesn’t exist.
            </p>

            <div className="flex justify-center gap-3">
                <Link
                    to="/"
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    Go back home
                </Link>
               
            </div>
        </div>
    </div>
    );
};

export default NotFoundPage;