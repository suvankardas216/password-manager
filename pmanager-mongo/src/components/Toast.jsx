"use client"

import { useState, useCallback } from "react"
import { X, CheckCircle, AlertCircle, Info } from "lucide-react"

export const useToast = () => {
    const [toasts, setToasts] = useState([])

    const addToast = useCallback((type, message) => {
        const id = Math.random().toString(36).substr(2, 9)
        const newToast = { id, type, message }

        setToasts((prev) => [...prev, newToast])

        // Auto remove after 5 seconds
        setTimeout(() => {
            setToasts((prev) => prev.filter((toast) => toast.id !== id))
        }, 5000)
    }, [])

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, [])

    const toast = {
        success: (message) => addToast("success", message),
        error: (message) => addToast("error", message),
        info: (message) => addToast("info", message),
    }

    return { toast, toasts, removeToast }
}

export const ToastContainer = ({ toasts, removeToast }) => {
    if (toasts.length === 0) return null

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border max-w-sm ${toast.type === "success"
                            ? "bg-green-50 border-green-200 text-green-800"
                            : toast.type === "error"
                                ? "bg-red-50 border-red-200 text-red-800"
                                : "bg-blue-50 border-blue-200 text-blue-800"
                        }`}
                >
                    {toast.type === "success" && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {toast.type === "error" && <AlertCircle className="h-5 w-5 text-red-600" />}
                    {toast.type === "info" && <Info className="h-5 w-5 text-blue-600" />}

                    <span className="flex-1 text-sm font-medium">{toast.message}</span>

                    <button onClick={() => removeToast(toast.id)} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
    )
}
