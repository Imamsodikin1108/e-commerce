import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { menuData } from "./menuData";
import { motion, AnimatePresence } from "framer-motion";
import { TbMoon, TbSun, TbChevronRight, TbMenu2 } from "react-icons/tb";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Sidebar() {
    const [open, setOpen] = useState(true);
    const [expandedMenus, setExpandedMenus] = useState(['Product']);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [currentTheme, setCurrentTheme] = useState('light');
    const router = useRouter();

    useEffect(() => {
        setMounted(true);

        // Load sidebar state from localStorage
        const savedSidebarOpen = localStorage.getItem('sidebarOpen');
        if (savedSidebarOpen !== null) {
            setOpen(JSON.parse(savedSidebarOpen));
        }

        // Load expanded menus from localStorage
        const savedExpandedMenus = localStorage.getItem('expandedMenus');
        if (savedExpandedMenus) {
            setExpandedMenus(JSON.parse(savedExpandedMenus));
        }

        // Set default theme jika masih undefined
        if (theme) {
            setCurrentTheme(theme);
        }
    }, [theme]);

    // Save sidebar state to localStorage when it changes
    const handleSidebarToggle = () => {
        const newOpenState = !open;
        setOpen(newOpenState);
        localStorage.setItem('sidebarOpen', JSON.stringify(newOpenState));

        // Auto-collapse all expanded menus when sidebar is closed
        if (!newOpenState) {
            setExpandedMenus([]);
            localStorage.setItem('expandedMenus', JSON.stringify([]));
        }
    };

    const handleThemeToggle = () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        setCurrentTheme(newTheme);
    };

    const toggleMenu = (menuName) => {
        const newExpandedMenus = expandedMenus.includes(menuName)
            ? expandedMenus.filter(name => name !== menuName)
            : [...expandedMenus, menuName];

        setExpandedMenus(newExpandedMenus);
        localStorage.setItem('expandedMenus', JSON.stringify(newExpandedMenus));
    };

    return (
        <motion.aside
            animate={{ width: open ? 280 : 80 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`sticky top-0 h-screen flex flex-col border-r backdrop-blur-xl shadow-2xl transition-all duration-300 ${currentTheme === 'dark'
                ? 'bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-gray-800/95 border-gray-800/50 shadow-black/20'
                : 'bg-white border-white/20 shadow-xl'
                }`}
        >
            {/* Header */}
            <div className={`p-6 transition-colors border-b duration-300 ${currentTheme === 'dark' ? 'border-gray-700/50' : 'border-gray-300/50'
                }`}>
                <div className="flex items-center justify-between">
                    {open && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-3"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">P</span>
                            </div>
                            <div>
                                <h1 className={`font-bold text-lg transition-colors duration-300 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-800'
                                    }`}>Properti</h1>
                                <p className={`text-xs transition-colors duration-300 ${currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                                    }`}>Dashboard</p>
                            </div>
                        </motion.div>
                    )}

                    <motion.button
                        onClick={handleSidebarToggle}
                        className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${currentTheme === 'dark' ? 'hover:bg-gray-700/60' : 'hover:bg-gray-200/60'
                            }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <TbMenu2 className={`w-5 h-5 transition-colors duration-300 ${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                            }`} />
                    </motion.button>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 p-4 overflow-y-auto">
                <nav className="space-y-2">
                    {menuData.map((menu, index) => (
                        <div key={index}>
                            <motion.div
                                className="relative group"
                                whileHover={{ x: 2 }}
                                transition={{ duration: 0.2 }}
                            >
                                {/* Check if menu has href (single link) or children (dropdown) */}
                                {menu.href && !menu.children ? (
                                    // Single menu item with link
                                    <Link href={menu.href} className={`w-full flex items-center p-3 rounded-xl transition-all duration-300 group-hover:shadow-lg cursor-pointer ${router.pathname === menu.href
                                        ? currentTheme === 'dark'
                                            ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30'
                                            : 'bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200'
                                        : currentTheme === 'dark'
                                            ? 'hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50'
                                            : 'hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50'
                                        } ${!open ? 'justify-center' : ''}`}>
                                        <div className={`flex items-center ${open ? 'gap-3 flex-1 min-w-0' : 'justify-center'}`}>
                                            <div className={`p-2 rounded-lg transition-all duration-200 ${router.pathname === menu.href
                                                ? currentTheme === 'dark'
                                                    ? 'bg-blue-600/30'
                                                    : 'bg-blue-100'
                                                : currentTheme === 'dark'
                                                    ? 'bg-gray-800/80 group-hover:bg-gray-700'
                                                    : 'bg-gray-100/80 group-hover:bg-white'
                                                } ${!open ? 'bg-transparent' : ''}`}>
                                                <menu.icon className={`w-5 h-5 transition-colors duration-300 ${router.pathname === menu.href
                                                    ? 'text-blue-500'
                                                    : currentTheme === 'dark'
                                                        ? 'text-gray-300 group-hover:text-blue-400'
                                                        : 'text-gray-600 group-hover:text-blue-600'
                                                    }`} />
                                            </div>
                                            {open && (
                                                <span className={`font-medium transition-colors duration-300 truncate ${router.pathname === menu.href
                                                    ? 'text-blue-600'
                                                    : currentTheme === 'dark'
                                                        ? 'text-gray-200 group-hover:text-white'
                                                        : 'text-gray-700 group-hover:text-gray-900'
                                                    }`}>
                                                    {menu.name}
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                ) : (
                                    // Menu item with children (dropdown)
                                    <button
                                        onClick={() => menu.children ? toggleMenu(menu.name) : null}
                                        className={`w-full flex items-center p-3 rounded-xl transition-all duration-300 group-hover:shadow-lg cursor-pointer ${expandedMenus.includes(menu.name) && open
                                            ? currentTheme === 'dark'
                                                ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20'
                                                : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100'
                                            : currentTheme === 'dark'
                                                ? 'hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-gray-700/50'
                                                : 'hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50'
                                            } ${!open ? 'justify-center' : 'justify-between'}`}
                                    >
                                        <div className={`flex items-center ${open ? 'gap-3 flex-1 min-w-0' : 'justify-center'}`}>
                                            <div className={`relative p-2 rounded-lg transition-all duration-200 ${expandedMenus.includes(menu.name) && open
                                                ? currentTheme === 'dark'
                                                    ? 'bg-blue-600/20'
                                                    : 'bg-blue-100'
                                                : currentTheme === 'dark'
                                                    ? 'bg-gray-800/80 group-hover:bg-gray-700'
                                                    : 'bg-gray-100/80 group-hover:bg-white'
                                                } ${!open ? 'bg-transparent' : ''}`}>
                                                <menu.icon className={`w-5 h-5 transition-colors duration-300 ${expandedMenus.includes(menu.name) && open
                                                    ? 'text-blue-500'
                                                    : currentTheme === 'dark'
                                                        ? 'text-gray-300 group-hover:text-blue-400'
                                                        : 'text-gray-600 group-hover:text-blue-600'
                                                    }`} />

                                                {/* Small dot indicator for menus with children when sidebar is closed */}
                                                {menu.children && !open && (
                                                    <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full transition-colors duration-300 ${currentTheme === 'dark' ? 'bg-blue-400' : 'bg-blue-500'
                                                        }`}></div>
                                                )}
                                            </div>

                                            {open && (
                                                <span className={`font-medium transition-colors duration-300 truncate ${expandedMenus.includes(menu.name)
                                                    ? 'text-blue-600'
                                                    : currentTheme === 'dark'
                                                        ? 'text-gray-200 group-hover:text-white'
                                                        : 'text-gray-700 group-hover:text-gray-900'
                                                    }`}>
                                                    {menu.name}
                                                </span>
                                            )}
                                        </div>

                                        {/* Chevron icon - only show when sidebar is open */}
                                        {menu.children && open && (
                                            <motion.div
                                                animate={{ rotate: expandedMenus.includes(menu.name) ? 90 : 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="flex-shrink-0 ml-2"
                                            >
                                                <TbChevronRight className={`w-4 h-4 transition-colors duration-300 ${expandedMenus.includes(menu.name)
                                                    ? 'text-blue-500'
                                                    : currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-400'
                                                    }`} />
                                            </motion.div>
                                        )}
                                    </button>
                                )}

                                {/* Submenu */}
                                <AnimatePresence>
                                    {menu.children && expandedMenus.includes(menu.name) && open && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="ml-12 mt-2 space-y-1">
                                                {menu.children.map((sub, j) => (
                                                    <motion.a
                                                        key={j}
                                                        href={sub.href || '#'}
                                                        className={`flex justify-between items-center p-2 rounded-lg text-sm transition-all duration-200 ${currentTheme === 'dark'
                                                            ? 'text-gray-400 hover:text-white hover:bg-gray-800/60'
                                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/60'
                                                            }`}
                                                        whileHover={{ x: 4 }}
                                                    >
                                                        <span>{sub.name}</span>
                                                        {sub.badge && (
                                                            <motion.span
                                                                initial={{ scale: 0 }}
                                                                animate={{ scale: 1 }}
                                                                className="px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                                                            >
                                                                {sub.badge}
                                                            </motion.span>
                                                        )}
                                                    </motion.a>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    ))}
                </nav>
            </div>

            {/* Footer */}
            <div className={`p-4 border-t space-y-4 transition-colors duration-300 
                 ${currentTheme === 'dark' ? 'border-gray-700/50' : 'border-gray-300/50'}
                `}>
                {/* Theme Toggle */}
                <motion.button
                    onClick={handleThemeToggle}
                    className="w-full flex cursor-pointer items-center justify-center gap-3 p-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {currentTheme === 'dark' ? (
                        <TbSun className="w-5 h-5" />
                    ) : (
                        <TbMoon className="w-5 h-5" />
                    )}
                    {open && (
                        <span className="font-medium">
                            {currentTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                        </span>
                    )}
                </motion.button>
            </div>
        </motion.aside>
    );
}