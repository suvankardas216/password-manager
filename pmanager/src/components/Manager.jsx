"use client"
import { useEffect, useState } from "react"
import { Eye, EyeOff, Plus, Copy, ExternalLink, Edit, Trash2, Save, X } from "lucide-react"
import { useToast, ToastContainer } from "./Toast"
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
    const [show, setShow] = useState(false)
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [visiblePasswords, setVisiblePasswords] = useState(new Set())
    const [editingIndex, setEditingIndex] = useState(null)
    const [editForm, setEditForm] = useState({ site: "", username: "", password: "" })

    // Use the custom toast hook
    const { toast, toasts, removeToast } = useToast()


    const getPasswords = async () => {
        let req = await fetch('http://localhost:3000/')
        const passwords = await req.json()
        setPasswordArray(passwords)
    }

    useEffect(() => {
        getPasswords()
    }, [])

    const toggle = () => {
        setShow(!show)
    }

    const savePassword = async() => {
        if (!form.site || !form.username || !form.password) {
            toast.error("Please fill in all fields")
            return
        }

        setPasswordArray([...passwordArray,{...form, id: uuidv4()} ])
        let res = await fetch('http://localhost:3000/', { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({...form, id: uuidv4() }) })
        // localStorage.setItem("passwords", JSON.stringify(newPasswordArray))
        setForm({ site: "", username: "", password: "" })
        toast.success("Password saved successfully!")
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleEditChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value })
    }

    const startEdit = (index) => {
        setEditingIndex(index)
        setEditForm(passwordArray[index])
    }

    const cancelEdit = () => {
        setEditingIndex(null)
        setEditForm({ site: "", username: "", password: "" })
    }

    const saveEdit = async () => {
        console.log("Updating password with ID:", editForm.id);
    if (!editForm.site || !editForm.username || !editForm.password) {
        toast.error("Please fill in all fields")
        return
    }

    const original = passwordArray[editingIndex]  // get original entry to get _id
    const updatedPassword = { ...editForm, id: original.id, _id: original._id }

    try {
        const res = await fetch('http://localhost:3000/', {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedPassword)
        })

        if (!res.ok) throw new Error("Update failed")

        const updatedArray = [...passwordArray]
        updatedArray[editingIndex] = updatedPassword
        setPasswordArray(updatedArray)
        setEditingIndex(null)
        setEditForm({ site: "", username: "", password: "" })
        toast.success("Password updated successfully!")
    } catch (err) {
        console.error(err)
        toast.error("Failed to update password")
    }
}


    const deletePassword = async (id) => {
        console.log("Deleting password with ID:", id);
    if (!window.confirm("Are you sure you want to delete this password?")) return;

    try {
        // Send DELETE request with UUID-based `id`
        const res = await fetch("http://localhost:3000/", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }) // UUID from your item
        });

        if (!res.ok) throw new Error("Delete failed");

        // Update frontend list
        const updatedArray = passwordArray.filter(item => item.id !== id);
        setPasswordArray(updatedArray);
        toast.success("Password deleted successfully!");
    } catch (err) {
        console.error("Delete error:", err);
        toast.error("Failed to delete password");
    }
};


    const copyToClipboard = async (text, type) => {
        try {
            await navigator.clipboard.writeText(text)
            toast.success(`${type} copied to clipboard`)
        } catch (err) {
            toast.error("Failed to copy to clipboard")
        }
    }

    const togglePasswordVisibility = (index) => {
        const newVisible = new Set(visiblePasswords)
        if (newVisible.has(index)) {
            newVisible.delete(index)
        } else {
            newVisible.add(index)
        }
        setVisiblePasswords(newVisible)
    }

    return (
        <>
            <div>
                <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
            </div>

            {/* Toast Container */}
            <ToastContainer toasts={toasts} removeToast={removeToast} />

            <div className="mycontainer mx-auto max-w-6xl p-4 space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-bold mb-2">Password Manager</h1>
                    <p className="text-green-600 text-lg">Your own password manager</p>
                </div>

                {/* Add New Password Card */}
                <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Plus className="h-5 w-5" />
                            Add New Password
                        </h3>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="site" className="block text-sm font-medium text-gray-700">
                                Enter Website URL
                            </label>
                            <input
                                id="site"
                                value={form.site}
                                onChange={handleChange}
                                name="site"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            />
                        </div>

                        <div className="flex gap-6">
                            <div className="space-y-2 flex-1">
                                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                                    Enter Username
                                </label>
                                <input
                                    id="username"
                                    value={form.username}
                                    onChange={handleChange}
                                    name="username"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                />
                            </div>

                            <div className="space-y-2 flex-1">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Enter Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        type={show ? "text" : "password"}
                                        name="password"
                                        className="w-full px-3 py-2 pr-12 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
                                        onClick={toggle}
                                    >
                                        {show ? <EyeOff className="h-4 w-4 text-gray-500" /> : <Eye className="h-4 w-4 text-gray-500" />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={savePassword}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Add Password
                        </button>
                    </div>
                </div>

                {/* Passwords Section */}
                <div className="passwords space-y-4">
                    <h2 className="font-bold text-3xl">Your Passwords</h2>
                    {passwordArray.length === 0 && (
                        <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                            <div className="flex items-center justify-center py-12">
                                <p className="text-gray-500 text-lg">No passwords to show</p>
                            </div>
                        </div>
                    )}
                    {passwordArray.length > 0 && (
                        <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold">Saved Passwords ({passwordArray.length})</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Website
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Username
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Password
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {passwordArray.map((item, index) => (
                                            <tr key={index} className="hover:bg-gray-50">
                                                {editingIndex === index ? (
                                                    // Edit Mode
                                                    <>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <input
                                                                value={editForm.site}
                                                                onChange={handleEditChange}
                                                                name="site"
                                                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                                                            />
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <input
                                                                value={editForm.username}
                                                                onChange={handleEditChange}
                                                                name="username"
                                                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                                                            />
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <input
                                                                value={editForm.password}
                                                                onChange={handleEditChange}
                                                                name="password"
                                                                type="text"
                                                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                                                            />
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex gap-2">
                                                                <button
                                                                    onClick={saveEdit}
                                                                    className="p-1 hover:bg-green-100 rounded text-green-600 hover:text-green-800 transition-colors"
                                                                    title="Save changes"
                                                                >
                                                                    <Save className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={cancelEdit}
                                                                    className="p-1 hover:bg-gray-100 rounded text-gray-600 hover:text-gray-800 transition-colors"
                                                                    title="Cancel edit"
                                                                >
                                                                    <X className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </>
                                                ) : (
                                                    // View Mode
                                                    <>
                                                        <td className="px-6 py-4 whitespace-nowrap max-w-64">
                                                            <div className="flex items-center justify-between gap-2">
                                                                <a
                                                                    href={item.site.startsWith("http") ? item.site : `https://${item.site}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="truncate hover:underline text-blue-600 hover:text-blue-800 flex items-center gap-1 flex-1"
                                                                >
                                                                    <span className="truncate">{item.site}</span>
                                                                    <ExternalLink className="h-3 w-3 flex-shrink-0" />
                                                                </a>
                                                                <button
                                                                    className="p-1 hover:bg-gray-100 rounded flex-shrink-0"
                                                                    onClick={() => copyToClipboard(item.site, "Website URL")}
                                                                    title="Copy website URL"
                                                                >
                                                                    <Copy className="h-3 w-3 text-gray-500" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap max-w-48">
                                                            <div className="flex items-center justify-between gap-2">
                                                                <span className="truncate font-medium flex-1">{item.username}</span>
                                                                <button
                                                                    className="p-1 hover:bg-gray-100 rounded flex-shrink-0"
                                                                    onClick={() => copyToClipboard(item.username, "Username")}
                                                                    title="Copy username"
                                                                >
                                                                    <Copy className="h-3 w-3 text-gray-500" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap max-w-48">
                                                            <div className="flex items-center justify-between gap-2">
                                                                <span className="truncate font-mono text-sm flex-1">
                                                                    {visiblePasswords.has(index) ? item.password : "••••••••"}
                                                                </span>
                                                                <div className="flex gap-1 flex-shrink-0">
                                                                    <button
                                                                        className="p-1 hover:bg-gray-100 rounded"
                                                                        onClick={() => togglePasswordVisibility(index)}
                                                                        title={visiblePasswords.has(index) ? "Hide password" : "Show password"}
                                                                    >
                                                                        {visiblePasswords.has(index) ? (
                                                                            <EyeOff className="h-3 w-3 text-gray-500" />
                                                                        ) : (
                                                                            <Eye className="h-3 w-3 text-gray-500" />
                                                                        )}
                                                                    </button>
                                                                    <button
                                                                        className="p-1 hover:bg-gray-100 rounded"
                                                                        onClick={() => copyToClipboard(item.password, "Password")}
                                                                        title="Copy password"
                                                                    >
                                                                        <Copy className="h-3 w-3 text-gray-500" />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex gap-2">
                                                                <button
                                                                    onClick={() => startEdit(index)}
                                                                    className="p-1 hover:bg-blue-100 rounded text-blue-600 hover:text-blue-800 transition-colors"
                                                                    title="Edit password"
                                                                >
                                                                    <Edit className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => deletePassword(item.id)}
                                                                    className="p-1 hover:bg-red-100 rounded text-red-600 hover:text-red-800 transition-colors"
                                                                    title="Delete password"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </>
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Manager
