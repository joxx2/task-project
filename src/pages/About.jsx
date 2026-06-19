import React from "react";

function About() {
    return (
        <section className="py-16 px-4 max-w-7xl mx-auto font-sans bg-gray-50 rounded-3xl my-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                        alt="Our team"
                        className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
                    />

                    <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-blue-100 rounded-full -z-10 blur-xl opacity-70"></div>
                </div>

                <div className="space-y-6 text-left">
                    <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">
                        Who we are
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                        We build the digital future with passion and dedication
                    </h2>

                    <p className="text-gray-600 leading-relaxed">
                        Our mission is to help businesses and individuals grow in the digital world
                        through innovative, fast, and secure solutions. We believe technology should
                        be simple and accessible to everyone.
                    </p>

                    <p className="text-gray-600 leading-relaxed">
                        With a dedicated team of experts, we work every day to bring your ideas to life,
                        ensuring the highest quality and maximum performance in every project.
                    </p>

                    <div className="pt-2">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition duration-300 shadow-sm">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;