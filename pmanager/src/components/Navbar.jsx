import { Github, Twitter, Linkedin, Instagram, Mail } from "lucide-react"

const Navbar = () => {
    return (
        <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg border-b border-slate-700">
            <div className="mycontainer flex items-center justify-between px-6 py-4 h-16 max-w-7xl mx-auto">
                {/* Logo */}
                <div className="logo font-bold text-3xl bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 cursor-pointer">
                    Secure<span className="text-yellow-400">Nest</span>
                </div>

                {/* Navigation Links */}
                <ul className="hidden md:flex">
                    <li className="flex gap-8">
                        <a
                            className="hover:text-green-400 hover:scale-105 transition-all duration-200 font-medium relative group"
                            href="#"
                        >
                            Home
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            className="hover:text-green-400 hover:scale-105 transition-all duration-200 font-medium relative group"
                            href="#"
                        >
                            About
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            className="hover:text-green-400 hover:scale-105 transition-all duration-200 font-medium relative group"
                            href="#"
                        >
                            Contact
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            className="hover:text-green-400 hover:scale-105 transition-all duration-200 font-medium relative group"
                            href="#"
                        >
                            Features
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    </li>
                </ul>

                {/* Social Media Links */}
                <div className="flex items-center gap-3">
                    <a
                        className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                        href="https://github.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                    >
                        <Github className="w-5 h-5 group-hover:text-green-400 transition-colors duration-200" />
                    </a>

                    <a
                        className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                        href="https://twitter.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Twitter"
                    >
                        <Twitter className="w-5 h-5 group-hover:text-blue-400 transition-colors duration-200" />
                    </a>

                    <a
                        className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                        href="https://linkedin.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5 group-hover:text-blue-500 transition-colors duration-200" />
                    </a>

                    <a
                        className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                        href="https://instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Instagram"
                    >
                        <Instagram className="w-5 h-5 group-hover:text-pink-400 transition-colors duration-200" />
                    </a>

                    <a
                        className="p-2 rounded-full hover:bg-slate-700 transition-all duration-200 hover:scale-110 group"
                        href="mailto:contact@securenest.com"
                        title="Email"
                    >
                        <Mail className="w-5 h-5 group-hover:text-yellow-400 transition-colors duration-200" />
                    </a>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden p-2 rounded-full hover:bg-slate-700 transition-all duration-200">
                        <div className="w-5 h-5 flex flex-col justify-center items-center">
                            <span className="block w-4 h-0.5 bg-white mb-1 transition-all duration-200"></span>
                            <span className="block w-4 h-0.5 bg-white mb-1 transition-all duration-200"></span>
                            <span className="block w-4 h-0.5 bg-white transition-all duration-200"></span>
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu (hidden by default) */}
            <div className="md:hidden bg-slate-800 border-t border-slate-700">
                <div className="px-6 py-4 space-y-3">
                    <a className="block hover:text-green-400 transition-colors duration-200 font-medium" href="#">
                        Home
                    </a>
                    <a className="block hover:text-green-400 transition-colors duration-200 font-medium" href="#">
                        About
                    </a>
                    <a className="block hover:text-green-400 transition-colors duration-200 font-medium" href="#">
                        Contact
                    </a>
                    <a className="block hover:text-green-400 transition-colors duration-200 font-medium" href="#">
                        Features
                    </a>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
