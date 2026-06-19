import React, { useState } from "react";

function Contact() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setIsLoading(true);

        const form = e.target;
        const formData = new FormData(form);

        try {
            const response = await fetch(
                "https://formspree.io/f/jonhajredinaj11@gmail.com",
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        Accept: "application/json",
                    },
                }
            );

            if (response.ok) {
                setIsSubmitted(true);
                form.reset();
            } else {
                setErrorMessage(
                    "An error occurred while sending the message. Please try again."
                );
            }
        } catch (error) {
            setErrorMessage(
                "Network error. Please check your internet connection."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="py-16 px-4 max-w-4xl mx-auto font-sans bg-white my-12">
            <div className="text-center mb-12">
                <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">
                    Contact Us
                </span>

                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mt-2">
                    Send us a message
                </h2>

                <p className="text-gray-600 mt-2">
                    Have a question or a project? Write to us and we will get back to you as soon as possible.
                </p>
            </div>

            {errorMessage && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-center space-x-3 shadow-sm transition-all duration-300">
                    <span className="text-xl">⚠️</span>

                    <p className="text-sm font-medium">
                        {errorMessage}
                    </p>
                </div>
            )}

            {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-3xl text-center shadow-sm max-w-lg mx-auto animate-fade-in">
                    <div className="text-4xl mb-3">🎉</div>

                    <h3 className="text-2xl font-bold mb-2 text-green-900">
                        Message Sent!
                    </h3>

                    <p className="text-sm text-green-700 leading-relaxed">
                        Thank you for contacting us. Your message has been successfully sent,
                        and we will get back to you shortly via email.
                    </p>

                    <button
                        onClick={() => setIsSubmitted(false)}
                        className="mt-6 bg-green-800 hover:bg-green-900 text-white text-sm font-semibold py-2.5 px-6 rounded-xl transition shadow-sm"
                    >
                        Send Another Message
                    </button>
                </div>
            ) : (
                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm text-left"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                id="name"
                                required
                                placeholder="John Doe"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                id="email"
                                required
                                placeholder="example@email.com"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="subject"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            id="subject"
                            required
                            placeholder="What is this regarding?"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="message"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Your Message
                        </label>

                        <textarea
                            name="message"
                            id="message"
                            rows="5"
                            required
                            placeholder="Write your message here..."
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
                        />
                    </div>

                    <div className="text-right">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition duration-300 shadow-sm ${isLoading ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            {isLoading ? "Sending..." : "Send Message"}
                        </button>
                    </div>
                </form>
            )}
        </section>
    );
}

export default Contact;