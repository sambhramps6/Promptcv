function Footer() {
    return (
        <footer className="bg-gray-900 text-white p-8 mt-8">
            <div className="container mx-auto">
                {/* Logo and Brand Section */}
                <div className="flex flex-col items-center mb-6">
                    <div className="flex items-center space-x-3 mb-4">
                        <img
                            src="/footer-logo.svg"
                            alt="PromptCV Logo"
                            className="h-10 w-10"
                        />
                        <div className="text-3xl font-bold">
                            <span className="text-white">Prompt</span>
                            <span className="text-blue-500">CV</span>
                        </div>
                    </div>
                    <p className="text-gray-300 text-center max-w-md">
                        Create professional resumes with AI-powered assistance.
                        Build, customize, and download your perfect CV in minutes.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                    <div>
                        <h4 className="text-lg font-semibold mb-3 text-blue-400">Product</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Resume Builder</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Templates</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">AI Assistant</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-3 text-blue-400">Company</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-3 text-blue-400">Support</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Support</a></li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 pt-6 text-center">
                    <p className="text-gray-400">
                        &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Prompt</span><span className="text-blue-500 font-semibold">CV</span>. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
export default Footer;
