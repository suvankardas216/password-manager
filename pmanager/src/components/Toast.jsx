"use client"

import { useState, useEffect } from "react"
import { CheckCircle, XCircle, AlertCircle, Info, X } from "lucide-react"

const Toast = ({ message, type = "success", duration = 3000, onClose }) => {
    const [isVisible, setIsVisible] = useState(true)
    const [isExiting, setIsExiting] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true)
            setTimeout(() => {
                setIsVisible(false)
                onClose?.()
            }, 300)
        }, duration)

        return () => clearTimeout(timer)
    }, [duration, onClose])

    const handleClose = () => {
        setIsExiting(true)
        setTimeout(() => {
            setIsVisible(false)
            onClose?.()
        }, 300)
    }

    if (!isVisible) return null

    const toastConfig = {
        success: {
            icon: CheckCircle,
            bgColor: "bg-gradient-to-r from-green-500 to-emerald-600",
            borderColor: "border-green-400",
            iconColor: "text-white",
            progressColor: "bg-green-300",
        },
        error: {
            icon: XCircle,
            bgColor: "bg-gradient-to-r from-red-500 to-rose-600",
            borderColor: "border-red-400",
            iconColor: "text-white",
            progressColor: "bg-red-300",
        },
        warning: {
            icon: AlertCircle,
            bgColor: "bg-gradient-to-r from-yellow-500 to-amber-600",
            borderColor: "border-yellow-400",
            iconColor: "text-white",
            progressColor: "bg-yellow-300",
        },
        info: {
            icon: Info,
            bgColor: "bg-gradient-to-r from-blue-500 to-cyan-600",
            borderColor: "border-blue-400",
            iconColor: "text-white",
            progressColor: "bg-blue-300",
        },
    }

    const config = toastConfig[type]
    const IconComponent = config.icon

    return (
        <div
            className={`fixed top-4 right-4 z-50 transform transition-all duration-300 ease-in-out ${isExiting ? "translate-x-full opacity-0" : "translate-x-0 opacity-100"
                }`}
        >
            <div
                className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-lg shadow-2xl backdrop-blur-sm min-w-80 max-w-md w-full overflow-hidden`}
            >
                <div className="p-5">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 mr-4">
                            <IconComponent className={`h-7 w-7 ${config.iconColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-base font-medium text-white leading-relaxed break-words">{message}</p>
                        </div>
                        <div className="ml-4 flex-shrink-0">
                            <button
                                className="inline-flex text-white hover:text-gray-200 focus:outline-none focus:text-gray-200 transition-colors duration-200 p-1 rounded-full hover:bg-black hover:bg-opacity-20"
                                onClick={handleClose}
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 bg-black bg-opacity-20">
                    <div
                        className={`h-full ${config.progressColor} transition-all ease-linear`}
                        style={{
                            animation: `shrink ${duration}ms linear forwards`,
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

// Toast Container Component
const ToastContainer = ({ toasts, removeToast }) => {
    return (
        <div className="fixed top-4 right-4 z-50 space-y-3">
            {toasts.map((toast) => (
                <Toast
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                    duration={toast.duration}
                    onClose={() => removeToast(toast.id)}
                />
            ))}
        </div>
    )
}

// Custom Hook for Toast Management
export const useToast = () => {
    const [toasts, setToasts] = useState([])

    const addToast = (message, type = "success", duration = 3000) => {
        const id = Date.now() + Math.random()
        const newToast = { id, message, type, duration }

        setToasts((prev) => [...prev, newToast])
    }

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }

    const toast = {
        success: (message, duration) => addToast(message, "success", duration),
        error: (message, duration) => addToast(message, "error", duration),
        warning: (message, duration) => addToast(message, "warning", duration),
        info: (message, duration) => addToast(message, "info", duration),
    }

    return { toast, toasts, removeToast }
}

// CSS for progress bar animation (add this to your global CSS)
const toastStyles = `
@keyframes shrink {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}
`

export { Toast, ToastContainer, toastStyles }
export default Toast
