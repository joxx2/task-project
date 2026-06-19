import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [notification, setNotification] = useState({
        show: false,
        message: "",
        type: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!fullName || !email || !password) {
            setNotification({
                show: true,
                message:
                    "Ju lutem plotësoni të gjitha fushat për të vazhduar!",
                type: "error",
            });
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3001/users?email=${email}`
            );

            const users = await response.json();

            if (users.length === 0) {
                setNotification({
                    show: true,
                    message:
                        "Përdoruesi nuk ekziston! Ju lutem regjistrohuni tani.",
                    type: "error",
                });
                return;
            }

            const foundUser = users[0];

            if (
                foundUser.name.toLowerCase() !== fullName.toLowerCase()
            ) {
                setNotification({
                    show: true,
                    message:
                        "Emri i plotë nuk përputhet me llogarinë e këtij emaili!",
                    type: "error",
                });
                return;
            }

            if (foundUser.password !== password) {
                setNotification({
                    show: true,
                    message:
                        "Fjalëkalimi i shkruar është i pasaktë!",
                    type: "error",
                });
                return;
            }

            const initial = foundUser.name
                ? foundUser.name.charAt(0).toUpperCase()
                : "U";

            const userData = {
                fullName: foundUser.name,
                email: foundUser.email,
                password: foundUser.password,
                initial,
            };

            localStorage.setItem(
                "user",
                JSON.stringify(userData)
            );

            localStorage.setItem("loginSuccess", "true");

            setNotification({
                show: true,
                message: `Identifikimi u krye me sukses! Mirëseerdhe ${foundUser.name}.`,
                type: "success",
            });

            setTimeout(() => {
                navigate("/dashboard");
            }, 2000);
        } catch (error) {
            console.error(error);

            setNotification({
                show: true,
                message:
                    "Nuk mund të lidhemi me serverin!",
                type: "error",
            });
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#f8f9fd] p-4 relative">
            {notification.show && (
                <div
                    className={`fixed top-5 right-5 z-50 flex items-center p-4 rounded-xl shadow-lg border max-w-md transition-all duration-300 ${notification.type === "success"
                            ? "bg-green-50 border-green-200 text-green-800"
                            : "bg-red-50 border-red-200 text-red-800"
                        }`}
                >
                    <div className="mr-3 bg-white p-1.5 rounded-lg shadow-sm">
                        {notification.type === "success" ? (
                            <span className="text-green-600 font-bold">
                                ✓
                            </span>
                        ) : (
                            <span className="text-red-600 font-bold">
                                ✕
                            </span>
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

            <div className="w-full max-w-md bg-white border rounded-xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-center text-violet-600 mb-6">
                    ✓ TaskManager Login
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Emri i Plotë
                        </label>

                        <input
                            type="text"
                            placeholder="p.sh. John Doe"
                            value={fullName}
                            onChange={(e) =>
                                setFullName(e.target.value)
                            }
                            className="w-full border rounded-lg p-3 outline-none focus:border-violet-600 transition-all text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="john.doe@example.com"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            className="w-full border rounded-lg p-3 outline-none focus:border-violet-600 transition-all text-sm"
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
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            className="w-full border rounded-lg p-3 outline-none focus:border-violet-600 transition-all text-sm"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-lg transition-colors mt-2 text-sm"
                    >
                        Hyni në Llogari
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-5">
                    Nuk keni një llogari?{" "}
                    <Link
                        to="/register"
                        className="text-violet-600 font-medium hover:underline"
                    >
                        Regjistrohuni Tani
                    </Link>
                </p>
            </div>
        </div>
    );
}