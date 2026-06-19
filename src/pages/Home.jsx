import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();

    return (
        <>
            <div className="min-h-screen bg-white px-10 py-10">

                <div className="flex flex-col lg:flex-row justify-between items-center">

                    <div className="lg:w-1/2">
                        <h1 className="text-5xl font-bold text-gray-900">
                            Organize Your Tasks,
                        </h1>

                        <h1 className="text-5xl font-bold text-indigo-600 mt-2">
                            Boost Your Productivity
                        </h1>

                        <p className="text-gray-500 mt-6 text-lg">
                            TaskManager helps you keep track of your tasks,
                            stay organized, and get more done every day.
                        </p>

                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => navigate("/register")}
                                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
                            >
                                Get Started
                            </button>

                            <button
                                onClick={() => navigate("/learnmore")}
                                className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
                            >
                                Learn More
                            </button>
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex justify-center mt-10 lg:mt-0">
                        <img
                            src="/img1.1.png"
                            alt="tasks"
                            className="w-[420px]"
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 bg-gray-50 rounded-xl p-8 mt-20">

                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="font-bold text-lg">Stay Organized</h2>
                        <p className="text-gray-500 mt-2">
                            Keep all your tasks in one place and never miss a deadline.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="font-bold text-lg">Increase Productivity</h2>
                        <p className="text-gray-500 mt-2">
                            Focus on what matters and get more done in less time.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="font-bold text-lg">Secure & Private</h2>
                        <p className="text-gray-500 mt-2">
                            Your data is safe with us. We value your privacy.
                        </p>
                    </div>
                </div>

                <section className="py-24">
                    <h2 className="text-4xl font-bold text-center mb-14">
                        How It Works
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">

                        <div className="shadow-lg rounded-xl p-8 text-center">
                            <h3 className="font-bold text-xl mb-4">
                                Create Tasks
                            </h3>
                            <p className="text-gray-500">
                                Easily create and organize your daily tasks.
                            </p>
                        </div>

                        <div className="shadow-lg rounded-xl p-8 text-center">
                            <h3 className="font-bold text-xl mb-4">
                                Track Progress
                            </h3>
                            <p className="text-gray-500">
                                Monitor completed and pending work anytime.
                            </p>
                        </div>

                        <div className="shadow-lg rounded-xl p-8 text-center">
                            <h3 className="font-bold text-xl mb-4">
                                Achieve Goals
                            </h3>
                            <p className="text-gray-500">
                                Finish more tasks and stay productive every day.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="bg-indigo-600 rounded-2xl py-16 text-white">
                    <div className="grid md:grid-cols-4 gap-8 text-center">

                        <div>
                            <h1 className="text-5xl font-bold">10K+</h1>
                            <p className="mt-2">Users</p>
                        </div>

                        <div>
                            <h1 className="text-5xl font-bold">50K+</h1>
                            <p className="mt-2">Completed Tasks</p>
                        </div>

                        <div>
                            <h1 className="text-5xl font-bold">99%</h1>
                            <p className="mt-2">Success Rate</p>
                        </div>

                        <div>
                            <h1 className="text-5xl font-bold">24/7</h1>
                            <p className="mt-2">Support</p>
                        </div>

                    </div>
                </section>

                <section className="py-24">
                    <h2 className="text-4xl font-bold text-center mb-14">
                        What Our Users Say
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">

                        <div className="shadow-lg rounded-xl p-8">
                            <p className="text-gray-500 italic">
                                "Amazing app! It helps me organize all my daily work."
                            </p>
                            <h3 className="font-bold mt-5">John Doe</h3>
                        </div>

                        <div className="shadow-lg rounded-xl p-8">
                            <p className="text-gray-500 italic">
                                "Very simple and beautiful interface. I use it every day."
                            </p>
                            <h3 className="font-bold mt-5">Sarah Smith</h3>
                        </div>

                        <div className="shadow-lg rounded-xl p-8">
                            <p className="text-gray-500 italic">
                                "The best task management application I've ever tried."
                            </p>
                            <h3 className="font-bold mt-5">David Wilson</h3>
                        </div>

                    </div>
                </section>

                <section className="bg-gray-900 text-white rounded-2xl py-20 text-center">

                    <h2 className="text-4xl font-bold">
                        Ready to Boost Your Productivity?
                    </h2>

                    <p className="text-gray-300 mt-5">
                        Join thousands of users and start managing your tasks smarter today.
                    </p>

                    <button
                        onClick={() => navigate("/register")}
                        className="mt-8 bg-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Get Started Now
                    </button>
                </section>
            </div>

            <footer className="bg-gray-900 text-white mt-20">

                <div className="max-w-7xl mx-auto px-10 py-12 grid md:grid-cols-4 gap-10">

                    <div>
                        <h2 className="text-2xl font-bold text-indigo-400">
                            TaskManager
                        </h2>
                        <p className="text-gray-400 mt-4">
                            Organize your tasks and increase productivity with our modern task management platform.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li>Home</li>
                            <li>About</li>
                            <li>Features</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li>Help Center</li>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Contact</h3>
                        <p className="text-gray-400">support@taskmanager.com</p>
                        <p className="text-gray-400 mt-2">+383 44 123 456</p>
                    </div>

                </div>

                <div className="border-t border-gray-700 py-5 text-center text-gray-500">
                    © 2026 TaskManager. All rights reserved.
                </div>

            </footer>
        </>
    );
};

export default Home;