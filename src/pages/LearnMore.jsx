import React from "react";
import { useNavigate } from "react-router-dom";

const LearnMore = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white px-10 py-16">

            <h1 className="text-5xl font-bold text-center text-gray-900">
                Learn More About TaskManager
            </h1>

            <p className="text-center text-gray-500 mt-6 max-w-2xl mx-auto">
                TaskManager helps you organize tasks, improve productivity, and manage your daily workflow in a simple and modern way.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-16">

                <div className="p-6 shadow-lg rounded-xl">
                    <h2 className="font-bold text-xl text-indigo-600">Easy Task Management</h2>
                    <p className="text-gray-500 mt-2">
                        Create, edit, and organize your tasks effortlessly.
                    </p>
                </div>

                <div className="p-6 shadow-lg rounded-xl">
                    <h2 className="font-bold text-xl text-indigo-600">Stay Productive</h2>
                    <p className="text-gray-500 mt-2">
                        Focus on what matters and get more done every day.
                    </p>
                </div>

                <div className="p-6 shadow-lg rounded-xl">
                    <h2 className="font-bold text-xl text-indigo-600">Track Progress</h2>
                    <p className="text-gray-500 mt-2">
                        Monitor your completed tasks and achievements.
                    </p>
                </div>

            </div>

            <div className="text-center mt-20">
                <button
                    onClick={() => navigate("/register")}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
                >
                    Get Started
                </button>
            </div>

        </div>
    );
};

export default LearnMore;
