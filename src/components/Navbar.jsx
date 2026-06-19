import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    // Kontrollon nëse përdoruesi është i loguar
    const isLoggedIn = localStorage.getItem("user") !== null;

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("loginSuccess");
        navigate("/login");
        window.location.reload();
    };

    return (
        <nav className="w-full border-b border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

                {/* Logo */}
                <NavLink to="/" className="flex items-center gap-2">
                    <span className="text-indigo-600 text-2xl">☑</span>
                    <h1 className="text-xl font-bold text-gray-900">
                        TaskManager
                    </h1>
                </NavLink>

                {/* Links */}
                <div className="hidden md:flex items-center gap-10">
                    <NavLink
                        to="/"
                        className="text-gray-700 hover:text-indigo-600 transition"
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/features"
                        className="text-gray-700 hover:text-indigo-600 transition"
                    >
                        Features
                    </NavLink>

                    <NavLink
                        to="/about"
                        className="text-gray-700 hover:text-indigo-600 transition"
                    >
                        About
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className="text-gray-700 hover:text-indigo-600 transition"
                    >
                        Contact
                    </NavLink>

                    {isLoggedIn && (
                        <NavLink
                            to="/dashboard"
                            className="text-indigo-600 font-medium hover:text-indigo-800 transition"
                        >
                            Dashboard
                        </NavLink>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-3">
                    {!isLoggedIn ? (
                        <>
                            <button
                                onClick={() => navigate("/login")}
                                className="px-5 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition text-sm font-medium"
                            >
                                Log in
                            </button>

                            <button
                                onClick={() => navigate("/register")}
                                className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                            >
                                Get Started
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium shadow-sm"
                        >
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
