import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { TbUser, TbMail, TbPhone, TbCalendar } from "react-icons/tb";
import { motion } from "framer-motion";

export default function Customers() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-white text-gray-800">
                <h1 className="text-2xl font-bold">Loading...</h1>
            </div>
        );
    }

    const customers = [
        {
            id: 1,
            name: "John Doe",
            email: "john@example.com",
            phone: "+1 234 567 8900",
            joinDate: "2024-01-15",
            avatar: "JD"
        },
        {
            id: 2,
            name: "Jane Smith",
            email: "jane@example.com",
            phone: "+1 234 567 8901",
            joinDate: "2024-02-20",
            avatar: "JS"
        },
        {
            id: 3,
            name: "Mike Johnson",
            email: "mike@example.com",
            phone: "+1 234 567 8902",
            joinDate: "2024-03-10",
            avatar: "MJ"
        }
    ];

    return (
        <div className={`min-h-screen p-6 transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'
            }`}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">Customers</h1>
                    <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        Manage your customer relationships and view customer data.
                    </p>
                </div>

                {/* Customers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {customers.map((customer, index) => (
                        <motion.div
                            key={customer.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className={`rounded-2xl p-6 backdrop-blur-xl border transition-all duration-300 ${theme === 'dark'
                                    ? 'bg-gray-800/50 border-gray-700/50 hover:bg-gray-800/70'
                                    : 'bg-white/70 border-white/20 hover:bg-white/90'
                                }`}
                        >
                            {/* Avatar */}
                            <div className="flex justify-center mb-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-lg">
                                    {customer.avatar}
                                </div>
                            </div>

                            {/* Customer Info */}
                            <div className="text-center space-y-3">
                                <h3 className="text-xl font-semibold">{customer.name}</h3>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-center gap-2">
                                        <TbMail className="w-4 h-4 text-blue-500" />
                                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {customer.email}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-center gap-2">
                                        <TbPhone className="w-4 h-4 text-green-500" />
                                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {customer.phone}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-center gap-2">
                                        <TbCalendar className="w-4 h-4 text-purple-500" />
                                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                                            Joined {customer.joinDate}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
