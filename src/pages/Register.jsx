import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [notification, setNotification] = useState({
        show: false,
        message: "",
        type: "",
    });

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!name || !email || !password || !confirmPassword) {
            setNotification({
                show: true,
                message: "Ju lutem plotësoni të gjitha fushat!",
                type: "error",
            });
            return;
        }

        if (password.length < 6) {
            setNotification({
                show: true,
                message: "Fjalëkalimi duhet të jetë të paktën 6 karaktere!",
                type: "error",
            });
            return;
        }

        if (password !== confirmPassword) {
            setNotification({
                show: true,
                message: "Fjalëkalimet e shkruara nuk përputhen!",
                type: "error",
            });
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3001/users?email=${email}`
            );

            const users = await response.json();

            if (users.length > 0) {
                setNotification({
                    show: true,
                    message: "Ky email është i regjistruar një herë në sistem!",
                    type: "error",
                });
                return;
            }

            await fetch("http://localhost:3001/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                }),
            });

            navigate("/login");
        } catch (error) {
            console.error(error);

            setNotification({
                show: true,
                message: "Nuk mund të lidhemi me serverin!",
                type: "error",
            });
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fd] flex flex-col items-center justify-center p-4 relative">
            {notification.show && (
                <div
                    className={`fixed top-5 right-5 z-50 flex items-center p-4 rounded-xl shadow-lg border max-w-md transition-all duration-300 ${notification.type === "success"
                            ? "bg-green-50 border-green-200 text-green-800"
                            : "bg-red-50 border-red-200 text-red-800"
                        }`}
                >
                    <div className="mr-3 bg-white p-1.5 rounded-lg shadow-sm">
                        {notification.type === "success" ? (
                            <span className="text-green-600 font-bold">✓</span>
                        ) : (
                            <span className="text-red-600 font-bold">✕</span>
                        )}
                    </div>

                    <div className="flex-1 mr-4">
                        <p className="text-sm font-semibold">
                            {notification.type === "success"
                                ? "Sukses!"
                                : "Gabim!"}
                        </p>

                        <p className="text-xs opacity-90">
                            {notification.message}
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            setNotification({
                                show: false,
                                message: "",
                                type: "",
                            })
                        }
                        className="text-gray-400 hover:text-gray-600 text-sm font-bold"
                    >
                        ✕
                    </button>
                </div>
            )}

            <div className="flex items-center gap-2 mb-6">
                <span className="text-indigo-600 text-2xl">☑</span>
                <h1 className="font-bold text-xl text-gray-900">
                    TaskManager
                </h1>
            </div>

            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-sm border">
                <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
                    Krijo Llogari
                </h2>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Emri i Plotë
                        </label>

                        <input
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border p-3 rounded-lg outline-none focus:border-indigo-600 text-sm transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border p-3 rounded-lg outline-none focus:border-indigo-600 text-sm transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Fjalëkalimi
                        </label>

                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border p-3 rounded-lg outline-none focus:border-indigo-600 text-sm transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Konfirmo Fjalëkalimin
                        </label>

                        <input
                            type="password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            className="w-full border p-3 rounded-lg outline-none focus:border-indigo-600 text-sm transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-colors text-sm mt-2"
                    >
                        Regjistrohu
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-5">
                    Keni një llogari?{" "}
                    <Link
                        to="/login"
                        className="text-indigo-600 font-medium hover:underline"
                    >
                        Log In këtu
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;