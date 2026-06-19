import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();
    const [page, setPage] = useState("dashboard");

    const [notification, setNotification] = useState({ show: false, message: "", type: "" });

    const [user, setUser] = useState(() => {
        const loggedInUser = localStorage.getItem("user");
        return loggedInUser ? JSON.parse(loggedInUser) : {
            fullName: "John Doe",
            email: "john.doe@example.com",
            initial: "J",
            password: "123"
        };
    });

    const [passwordState, setPasswordState] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    useEffect(() => {
        const hasJustLoggedIn = localStorage.getItem("loginSuccess");
        if (hasJustLoggedIn === "true") {
            setNotification({
                show: true,
                message: `Mirëseerdhe përsëri, ${user.fullName}! Kyçja u krye me sukses.`,
                type: "success"
            });

            localStorage.removeItem("loginSuccess");

            setTimeout(() => {
                setNotification({ show: false, message: "", type: "" });
            }, 4000);
        }
    }, [user.fullName]);

    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [
            { id: 1, title: "Buy groceries", status: "Completed", date: "2024-05-20" },
            { id: 2, title: "Study React", status: "In Progress", date: "2024-05-22" },
            { id: 3, title: "Build a project", status: "Pending", date: "2024-05-25" },
            { id: 4, title: "Read a book", status: "In Progress", date: "2024-05-30" },
        ];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const [newTask, setNewTask] = useState({ title: "", description: "", status: "Pending", date: "" });
    const [editUser, setEditUser] = useState(user);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.title || !newTask.date) return;

        setTasks([...tasks, { id: Date.now(), title: newTask.title, status: newTask.status, date: newTask.date }]);
        setNewTask({ title: "", description: "", status: "Pending", date: "" });

        setNotification({ show: true, message: "Task-i u shtua me sukses!", type: "success" });
        setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);

        setPage("tasks");
    };

    const deleteTask = (id) => {
        if (confirm("Je i sigurt që do ta fshish këtë task?")) {
            setTasks(tasks.filter((task) => task.id !== id));
            setNotification({ show: true, message: "Task-i u fshi.", type: "info" });
            setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
        }
    };

    const updateTaskStatus = (id, newStatus) => {
        setTasks(tasks.map((task) => task.id === id ? { ...task, status: newStatus } : task));
    };

    const updateProfile = () => {
        setUser(editUser);
        localStorage.setItem("user", JSON.stringify(editUser));

        setNotification({ show: true, message: "Profili u përditësua me sukses!", type: "success" });
        setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
    };

    const handleChangePassword = (e) => {
        e.preventDefault();

        if (user.password && passwordState.currentPassword !== user.password) {
            setNotification({ show: true, message: "Fjalëkalimi aktual është i pasaktë!", type: "error" });
            setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
            return;
        }

        if (passwordState.newPassword !== passwordState.confirmPassword) {
            setNotification({ show: true, message: "Fjalëkalimet e reja nuk përputhen me njëri-tjetrin!", type: "error" });
            setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
            return;
        }

        const updatedUser = {
            ...user,
            password: passwordState.newPassword
        };

        setUser(updatedUser);
        setEditUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

        setPasswordState({ currentPassword: "", newPassword: "", confirmPassword: "" });

        setNotification({ show: true, message: "Fjalëkalimi u ndryshua me sukses në sistem!", type: "success" });
        setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
    };

    const handleLogout = () => {
        if (confirm("A jeni të sigurt që dëshironi të largoheni?")) {
            localStorage.removeItem("user"); 
            navigate("/login"); 
        }
    };

    const totalTasks = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const pending = tasks.filter((t) => t.status === "Pending").length;
    const completionRate = totalTasks ? Math.round((completed / totalTasks) * 100) : 0;

    return (
        <div className="flex min-h-screen bg-[#f8f9fd] relative">

            {notification.show && (
                <div className={`fixed bottom-5 right-5 z-50 flex items-center p-4 rounded-xl shadow-lg border max-w-md transition-all ${notification.type === "success" ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"
                    }`}>
                    <div className="mr-3 bg-white p-1.5 rounded-lg shadow-sm">
                        {notification.type === "success" ? (
                            <span className="text-green-600 font-bold">✓</span>
                        ) : (
                            <span className="text-red-600 font-bold">✕</span>
                        )}
                    </div>
                    <div className="flex-1 mr-4">
                        <p className="text-sm font-semibold">{notification.type === "success" ? "Sukses!" : "Gabim"}</p>
                        <p className="text-xs opacity-90">{notification.message}</p>
                    </div>
                    <button
                        onClick={() => setNotification({ show: false, message: "", type: "" })}
                        className="text-gray-400 hover:text-gray-600 text-sm font-bold"
                    >
                        ✕
                    </button>
                </div>
            )}

            <div className="w-56 bg-white border-r flex flex-col justify-between">
                <div>
                    <div className="h-16 flex items-center px-5 border-b">
                        <h1 className="font-bold text-violet-600 text-xl">✓ TaskManager</h1>
                    </div>
                    <div className="p-4 space-y-2 text-sm">
                        <button onClick={() => setPage("dashboard")} className={`w-full text-left p-3 rounded-lg ${page === "dashboard" ? "bg-violet-100 text-violet-600 font-medium" : "hover:bg-gray-100"}`}>Dashboard</button>
                        <button onClick={() => setPage("tasks")} className={`w-full text-left p-3 rounded-lg ${page === "tasks" ? "bg-violet-100 text-violet-600 font-medium" : "hover:bg-gray-100"}`}>All Tasks</button>
                        <button onClick={() => setPage("add")} className={`w-full text-left p-3 rounded-lg ${page === "add" ? "bg-violet-100 text-violet-600 font-medium" : "hover:bg-gray-100"}`}>Add Task</button>
                        <button onClick={() => setPage("profile")} className={`w-full text-left p-3 rounded-lg ${page === "profile" ? "bg-violet-100 text-violet-600 font-medium" : "hover:bg-gray-100"}`}>Profile</button>
                    </div>
                </div>

                <div className="p-4 border-t">
                    <button
                        onClick={handleLogout}
                        className="w-full text-left p-3 rounded-lg text-red-600 hover:bg-red-50 font-medium text-sm flex items-center gap-2"
                    >
                        <span>↪</span> Log Out
                    </button>
                </div>
            </div>

            <div className="flex-1">
                <div className="h-16 bg-white border-b flex justify-between items-center px-8">
                    <span className="text-2xl cursor-pointer">☰</span>
                    <div className="flex items-center gap-3">
                        <span className="text-sm">Welcome, {user.fullName || "User"} 👋</span>
                        <div className="w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center font-semibold">
                            {user.initial || "U"}
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    {page === "dashboard" && (
                        <>
                            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                            <p className="text-gray-500 mb-8">Here's an overview of your tasks.</p>

                            <div className="grid grid-cols-4 gap-5 mb-8">
                                <div className="bg-white border rounded-xl p-5">
                                    <p className="text-xs text-gray-500">Total Tasks</p>
                                    <h2 className="text-3xl font-bold mt-2">{totalTasks}</h2>
                                </div>
                                <div className="bg-white border rounded-xl p-5">
                                    <p className="text-xs text-gray-500">In Progress</p>
                                    <h2 className="text-3xl font-bold mt-2 text-blue-600">{inProgress}</h2>
                                </div>
                                <div className="bg-white border rounded-xl p-5">
                                    <p className="text-xs text-gray-500">Completed</p>
                                    <h2 className="text-3xl font-bold mt-2 text-green-600">{completed}</h2>
                                </div>
                                <div className="bg-white border rounded-xl p-5">
                                    <p className="text-xs text-gray-500">Pending</p>
                                    <h2 className="text-3xl font-bold mt-2 text-orange-600">{pending}</h2>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-white border rounded-xl p-6">
                                    <h3 className="font-semibold mb-6">Completion Rate</h3>
                                    <div className="relative w-48 h-48 mx-auto">
                                        <div className="w-48 h-48 rounded-full border-[16px] border-gray-200"></div>
                                        <div className="absolute top-0 left-0 w-48 h-48 rounded-full border-[16px] border-green-500" style={{ clipPath: `polygon(0 0, ${completionRate}% 0, ${completionRate}% 100%, 0 100%)` }}></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <span className="text-5xl font-bold text-green-600">{completionRate}%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white border rounded-xl p-6">
                                    <h3 className="font-semibold mb-4">Recent Tasks</h3>
                                    {tasks.slice(0, 4).map((task) => (
                                        <div key={task.id} className="flex justify-between items-center py-3 border-b last:border-none">
                                            <span>{task.title}</span>
                                            <span className={`text-xs px-3 py-1 rounded font-medium ${task.status === "Completed" ? "bg-green-100 text-green-600" : task.status === "In Progress" ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600"}`}>{task.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {page === "tasks" && (
                        <div className="bg-white border rounded-xl p-6">
                            <h1 className="text-3xl font-bold mb-6">All Tasks</h1>
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left p-3">Title</th>
                                        <th className="text-left p-3">Status</th>
                                        <th className="text-left p-3">Due Date</th>
                                        <th className="text-left p-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tasks.map((task) => (
                                        <tr key={task.id} className="border-b hover:bg-gray-50">
                                            <td className="p-3 font-medium">{task.title}</td>
                                            <td className="p-3">
                                                <select value={task.status} onChange={(e) => updateTaskStatus(task.id, e.target.value)} className="border rounded px-2 py-1 text-sm">
                                                    <option value="Pending">Pending</option>
                                                    <option value="In Progress">In Progress</option>
                                                    <option value="Completed">Completed</option>
                                                </select>
                                            </td>
                                            <td className="p-3">{task.date}</td>
                                            <td className="p-3">
                                                <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {page === "add" && (
                        <div className="bg-white border rounded-xl p-6 max-w-2xl">
                            <h1 className="text-3xl font-bold mb-6">Add New Task</h1>
                            <form onSubmit={addTask}>
                                <input type="text" placeholder="Task title" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} className="w-full border rounded-lg p-3 mb-4" required />
                                <textarea placeholder="Description (optional)" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} className="w-full border rounded-lg p-3 mb-4 h-32" />
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <select value={newTask.status} onChange={(e) => setNewTask({ ...newTask, status: e.target.value })} className="border rounded-lg p-3">
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                    <input type="date" value={newTask.date} onChange={(e) => setNewTask({ ...newTask, date: e.target.value })} className="border rounded-lg p-3" required />
                                </div>
                                <button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white px-10 py-3 rounded-lg font-medium">Add Task</button>
                            </form>
                        </div>
                    )}

                    {page === "profile" && (
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white border rounded-xl p-6">
                                <h3 className="font-semibold mb-4">Profile Information</h3>
                                <input value={editUser.fullName} onChange={(e) => setEditUser({ ...editUser, fullName: e.target.value })} className="w-full border rounded-lg p-3 mb-3" placeholder="Full Name" />
                                <input value={editUser.email} onChange={(e) => setEditUser({ ...editUser, email: e.target.value })} className="w-full border rounded-lg p-3 mb-4" placeholder="Email" />
                                <input value={editUser.initial} onChange={(e) => setEditUser({ ...editUser, initial: e.target.value.toUpperCase().slice(0, 1) })} maxLength={1} className="w-full border rounded-lg p-3 mb-4" placeholder="Initial (e.g. J)" />
                                <button onClick={updateProfile} className="w-full bg-violet-600 text-white py-3 rounded-lg hover:bg-violet-700">Save Changes</button>
                            </div>

                            <div className="bg-white border rounded-xl p-6">
                                <h3 className="font-semibold mb-4">Change Password</h3>
                                <form onSubmit={handleChangePassword}>
                                    <input
                                        type="password"
                                        placeholder="Current Password"
                                        value={passwordState.currentPassword}
                                        onChange={(e) => setPasswordState({ ...passwordState, currentPassword: e.target.value })}
                                        className="w-full border rounded-lg p-3 mb-3"
                                        required
                                    />
                                    <input
                                        type="password"
                                        placeholder="New Password"
                                        value={passwordState.newPassword}
                                        onChange={(e) => setPasswordState({ ...passwordState, newPassword: e.target.value })}
                                        className="w-full border rounded-lg p-3 mb-3"
                                        required
                                    />
                                    <input
                                        type="password"
                                        placeholder="Confirm New Password"
                                        value={passwordState.confirmPassword}
                                        onChange={(e) => setPasswordState({ ...passwordState, confirmPassword: e.target.value })}
                                        className="w-full border rounded-lg p-3 mb-4"
                                        required
                                    />
                                    <button type="submit" className="w-full bg-violet-600 text-white py-3 rounded-lg hover:bg-violet-700 font-medium transition-colors">
                                        Change Password
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}