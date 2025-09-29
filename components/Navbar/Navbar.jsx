import { useTheme } from "next-themes";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import {
    TbSearch,
    TbBell,
    TbUser,
    TbSettings,
    TbChevronDown,
    TbLogout,
    TbUserCircle,
    TbMail
} from "react-icons/tb";

export default function Navbar() {
    const { theme } = useTheme();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const [currentTheme, setCurrentTheme] = useState('light');
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        setMounted(true);
        if (theme) {
            setCurrentTheme(theme);
        }
    }, [theme]);

    // Handle click outside to close profile menu
    useEffect(() => {
        function handleClickOutside(event) {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfileMenu(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [profileRef]);

    // Data dummy untuk pages - nantinya akan diambil dari database
    const pageData = {
        '/': {
            title: 'Home',
            description: 'Welcome to Properti Management System',
            breadcrumb: ['Dashboard']
        },
        '/dashboard': {
            title: 'Dashboard',
            description: 'Monitor your business performance and key metrics',
            breadcrumb: ['Dashboard']
        },
        '/customers': {
            title: 'Customers',
            description: 'Manage customer relationships and view customer data',
            breadcrumb: ['Dashboard', 'Customers']
        },
        '/shop': {
            title: 'Shop',
            description: 'Manage your products, inventory and shop settings',
            breadcrumb: ['Dashboard', 'Shop']
        },
        '/income': {
            title: 'Income',
            description: 'Track revenue, earnings and financial analytics',
            breadcrumb: ['Dashboard', 'Income']
        },
        '/settings': {
            title: 'Settings',
            description: 'Configure your account and system preferences',
            breadcrumb: ['Dashboard', 'Settings']
        },
        '/help': {
            title: 'Help & Support',
            description: 'Get assistance and learn how to use the platform',
            breadcrumb: ['Dashboard', 'Help']
        },
        '/product/overview': {
            title: 'Product Overview',
            description: 'View all products and their performance metrics',
            breadcrumb: ['Dashboard', 'Products', 'Overview']
        },
        '/product/drafts': {
            title: 'Product Drafts',
            description: 'Manage draft products before publishing',
            breadcrumb: ['Dashboard', 'Products', 'Drafts']
        }
    };

    // Get page title based on current route - data akan diambil dari database
    const getPageTitle = () => {
        const path = router.pathname;
        return pageData[path]?.title || 'Dashboard';
    };

    const getPageDescription = () => {
        const path = router.pathname;
        return pageData[path]?.description || 'Welcome back, manage your business efficiently';
    };

    const getBreadcrumb = () => {
        const path = router.pathname;
        return pageData[path]?.breadcrumb || ['Dashboard'];
    };

    if (!mounted) {
        return null;
    }

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`sticky top-0 z-40 w-full border-b backdrop-blur-xl transition-all duration-300 shadow-lg ${
                currentTheme === 'dark'
                    ? 'bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-gray-800/95 shadow-black/20 border-gray-700/50'
                    : 'bg-white  shadow-md border-gray-300/50'
            }`}
        >
            <div className="flex items-center justify-between px-6 py-4">
                {/* Left Section - Dynamic Breadcrumb/Title */}
                <div className="flex items-center space-x-4">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        {/* Breadcrumb */}
                        {/* <div className="flex items-center space-x-1 mb-1">
                            {getBreadcrumb().map((crumb, index) => (
                                <div key={index} className="flex items-center">
                                    {index > 0 && (
                                        <span className={`mx-2 text-xs ${
                                            currentTheme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                                        }`}>/</span>
                                    )}
                                    <span className={`text-xs font-medium transition-colors duration-300 ${
                                        index === getBreadcrumb().length - 1
                                            ? currentTheme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                                            : currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                                    }`}>
                                        {crumb}
                                    </span>
                                </div>
                            ))}
                        </div> */}
                        
                        <h1 className={`text-xl font-semibold transition-colors duration-300 ${
                            currentTheme === 'dark' ? 'text-white' : 'text-gray-800'
                        }`}>
                            {getPageTitle()}
                        </h1>
                        <p className={`text-sm transition-colors duration-300 ${
                            currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                            {getPageDescription()}
                        </p>
                    </motion.div>
                </div>

                {/* Center Section - Search Bar */}
                {/* <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex-1 max-w-md mx-8"
                >
                    <div className="relative">
                        <motion.div
                            animate={{
                                scale: searchFocused ? 1.02 : 1,
                            }}
                            transition={{ duration: 0.2 }}
                            className={`relative flex items-center rounded-2xl border transition-all duration-300 ${searchFocused
                                ? currentTheme === 'dark'
                                    ? 'bg-gray-800/80 border-blue-500/50 shadow-lg shadow-blue-500/10'
                                    : 'bg-white/80 border-blue-300/50 shadow-lg shadow-blue-500/10'
                                : currentTheme === 'dark'
                                    ? 'bg-gray-800/50 border-gray-700/50 hover:bg-gray-800/70'
                                    : 'bg-gray-50/50 border-gray-200/50 hover:bg-gray-100/50'
                                }`}
                        >
                            <TbSearch className={`w-5 h-5 ml-4 transition-colors duration-300 ${searchFocused
                                ? 'text-blue-500'
                                : currentTheme === 'dark'
                                    ? 'text-gray-400'
                                    : 'text-gray-500'
                                }`} />
                            <input
                                type="text"
                                placeholder="Search anything..."
                                onFocus={() => setSearchFocused(true)}
                                onBlur={() => setSearchFocused(false)}
                                className={`w-full px-4 py-3 bg-transparent outline-none placeholder-gray-400 transition-colors duration-300 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-800'
                                    }`}
                            />
                        </motion.div>
                    </div>
                </motion.div> */}

                {/* Right Section - Notifications & Profile */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center space-x-4"
                >

                    {/* Notifications */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative p-3 rounded-xl transition-all duration-300 ${currentTheme === 'dark'
                            ? 'bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white'
                            : 'bg-gray-100/50 hover:bg-gray-200/50 text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        <TbBell className="w-5 h-5" />
                        {/* Notification badge */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full border-2 border-white dark:border-gray-900"
                        />
                    </motion.button>

                    {/* Profile Dropdown */}
                    <div className="relative" ref={profileRef}>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setShowProfileMenu(!showProfileMenu)}
                            className={`flex items-center space-x-3 p-2 rounded-xl transition-all duration-300 ${showProfileMenu
                                ? currentTheme === 'dark'
                                    ? 'bg-gray-800/70 border border-gray-700/50'
                                    : 'bg-gray-100/70 border border-gray-200/50'
                                : currentTheme === 'dark'
                                    ? 'hover:bg-gray-800/50'
                                    : 'hover:bg-gray-100/50'
                                }`}
                        >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold shadow-lg">
                                <TbUser className="w-5 h-5" />
                            </div>
                            <div className="hidden md:block text-left">
                                <p className={`text-sm font-medium transition-colors duration-300 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-800'
                                    }`}>
                                    John Doe
                                </p>
                                <p className={`text-xs transition-colors duration-300 ${currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                                    }`}>
                                    Administrator
                                </p>
                            </div>
                            <motion.div
                                animate={{ rotate: showProfileMenu ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <TbChevronDown className={`w-4 h-4 transition-colors duration-300 ${currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                                    }`} />
                            </motion.div>
                        </motion.button>

                        {/* Profile Dropdown Menu */}
                        {showProfileMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className={`absolute right-0 top-full mt-2 w-56 rounded-2xl border shadow-xl backdrop-blur-xl z-50 ${currentTheme === 'dark'
                                    ? 'bg-gray-800/95 border-gray-700/50'
                                    : 'bg-white/95 border-gray-200/50'
                                    }`}
                            >
                                <div className="p-2">
                                    <motion.a
                                        whileHover={{ x: 4 }}
                                        href="#"
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${currentTheme === 'dark'
                                            ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                                            : 'hover:bg-gray-100/50 text-gray-600 hover:text-gray-800'
                                            }`}
                                    >
                                        <TbUserCircle className="w-5 h-5" />
                                        <span>Profile</span>
                                    </motion.a>

                                    <motion.a
                                        whileHover={{ x: 4 }}
                                        href="#"
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${currentTheme === 'dark'
                                            ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                                            : 'hover:bg-gray-100/50 text-gray-600 hover:text-gray-800'
                                            }`}
                                    >
                                        <TbMail className="w-5 h-5" />
                                        <span>Messages</span>
                                    </motion.a>

                                    <motion.a
                                        whileHover={{ x: 4 }}
                                        href="#"
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${currentTheme === 'dark'
                                            ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                                            : 'hover:bg-gray-100/50 text-gray-600 hover:text-gray-800'
                                            }`}
                                    >
                                        <TbSettings className="w-5 h-5" />
                                        <span>Settings</span>
                                    </motion.a>

                                    <hr className={`my-2 ${currentTheme === 'dark' ? 'border-gray-700' : 'border-gray-200'
                                        }`} />

                                    <motion.button
                                        whileHover={{ x: 4 }}
                                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${currentTheme === 'dark'
                                            ? 'hover:bg-red-500/10 text-red-400 hover:text-red-300'
                                            : 'hover:bg-red-50 text-red-600 hover:text-red-700'
                                            }`}
                                    >
                                        <TbLogout className="w-5 h-5" />
                                        <span>Logout</span>
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.header>
    );
}
