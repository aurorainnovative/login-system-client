import React from 'react';

const ProfilePage = () => {
    return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md w-full">
            <img 
                src="https://via.placeholder.com/150" 
                alt="Profile" 
                className="w-32 h-32 rounded-full mx-auto mb-4"
            />
            <h2 className="text-2xl font-semibold text-center">John Doe</h2>
            <p className="text-gray-600 text-center">Web Developer</p>
            <div className="mt-4">
                <p className="text-gray-800">Email: johndoe@example.com</p>
                <p className="text-gray-800">Location: San Francisco, CA</p>
            </div>
        </div>
    </div>
    );
};

export default ProfilePage;