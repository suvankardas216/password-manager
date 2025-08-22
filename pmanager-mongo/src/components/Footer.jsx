import { Heart, Github, Twitter, Linkedin, Mail } from "lucide-react"

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-gray-200 border-t border-slate-700 shadow-lg mt-8">
            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="md:col-span-2">
                        <div className="font-bold text-3xl bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent mb-4">
                            Secure<span className="text-yellow-400">Nest</span>
                        </div>
                        <p className="text-gray-400 mb-4 max-w-md">
                            Your trusted password manager for secure digital life. Keep your passwords safe and accessible across all
                            your devices.
                        </p>
                        <div className="flex items-center space-x-2 text-sm">
                            <span>Created with</span>
                            <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
                            <span>
                                by <span className="font-semibold text-green-400">Suvankar Das</span>
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4 text-white">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support & Legal */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4 text-white">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                                    Security
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-700 mt-8 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        {/* Copyright */}
                        <div className="text-sm text-gray-400">
                            <p>© {currentYear} SecureNest. All rights reserved.</p>
                            <p className="mt-1">Protecting your digital identity since 2024.</p>
                        </div>

                        {/* Social Media Links */}
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-400 mr-2">Follow us:</span>
                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                                title="GitHub"
                            >
                                <Github className="w-4 h-4 group-hover:text-green-400 transition-colors duration-200" />
                            </a>
                            <a
                                href="https://twitter.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                                title="Twitter"
                            >
                                <Twitter className="w-4 h-4 group-hover:text-blue-400 transition-colors duration-200" />
                            </a>
                            <a
                                href="https://linkedin.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                                title="LinkedIn"
                            >
                                <Linkedin className="w-4 h-4 group-hover:text-blue-500 transition-colors duration-200" />
                            </a>
                            <a
                                href="mailto:contact@securenest.com"
                                className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                                title="Email"
                            >
                                <Mail className="w-4 h-4 group-hover:text-yellow-400 transition-colors duration-200" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Additional Info */}
                <div className="mt-4 pt-4 border-t border-slate-700">
                    <div className="text-center">
                        <p className="text-xs text-gray-500">
                            SecureNest uses industry-standard encryption to protect your data.
                            <a href="#" className="text-green-400 hover:text-green-300 ml-1">
                                Learn more about our security
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
