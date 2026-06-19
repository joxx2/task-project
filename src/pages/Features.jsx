import React from "react";

function Features() {
    const featuresList = [
        {
            id: 1,
            icon: "⚡",
            title: "High Performance",
            description:
                "The code is fully optimized to load in record time on any device.",
        },
        {
            id: 2,
            icon: "📱",
            title: "Responsive Design",
            description:
                "The interface adapts perfectly to mobile phones, tablets, and desktops.",
        },
        {
            id: 3,
            icon: "🔒",
            title: "Maximum Security",
            description:
                "Your data is encrypted and protected with the highest security standards.",
        },
        {
            id: 4,
            icon: "🛠️",
            title: "24/7 Support",
            description:
                "Our support team is always ready to assist you at any time.",
        },
    ];

    return (
        <section className="py-16 px-4 max-w-7xl mx-auto text-center font-sans">
            <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                    Our Key Features
                </h2>

                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Discover what makes our platform fast, unique, and user-friendly.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuresList.map((feature) => (
                    <div
                        key={feature.id}
                        className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-left"
                    >
                        <div className="text-4xl mb-4 bg-gray-50 w-14 h-14 flex items-center justify-center rounded-xl">
                            {feature.icon}
                        </div>

                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                            {feature.title}
                        </h3>

                        <p className="text-gray-600 text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Features;