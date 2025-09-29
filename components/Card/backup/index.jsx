import { motion, useMotionValue, useTransform } from "framer-motion"
import { useTheme } from "next-themes"
import Image from "next/image"
import { useState } from "react"
import {
    TbHeart,
    TbHeartFilled,
    TbMapPin,
    TbTrendingUp,
    TbCoin,
    TbChartLine,
    TbStar,
    TbEye,
    TbShare
} from "react-icons/tb"

export default function Propertycard({ image, title, location, distance, marketCap, tokenNav, currentPrice, status }) {
    const { theme } = useTheme()
    const [isLiked, setIsLiked] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const rotateX = useTransform(y, [-100, 100], [30, -30])
    const rotateY = useTransform(x, [-100, 100], [-30, 30])

    const statusConfig = {
        pending: {
            gradient: 'from-amber-500 via-yellow-500 to-orange-500',
            bgGradient: 'from-amber-500/10 via-yellow-500/10 to-orange-500/10',
            text: 'Unfulfilled IRO',
            icon: TbCoin,
            color: 'text-amber-400'
        },
        success: {
            gradient: 'from-emerald-500 via-green-500 to-teal-500',
            bgGradient: 'from-emerald-500/10 via-green-500/10 to-teal-500/10',
            text: 'IRO Succeeded',
            icon: TbTrendingUp,
            color: 'text-emerald-400'
        },
        failed: {
            gradient: 'from-red-500 via-pink-500 to-rose-500',
            bgGradient: 'from-red-500/10 via-pink-500/10 to-rose-500/10',
            text: 'Counterclaim Failed',
            icon: TbChartLine,
            color: 'text-red-400'
        },
    }

    const currentStatus = statusConfig[status] || statusConfig.pending
    const StatusIcon = currentStatus.icon

    return (
        <motion.div
            initial={{ opacity: 0, y: 40, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            // transition={{
            //     duration: 0.6,
            //     ease: [0.25, 0.46, 0.45, 0.94],
            //     delay: Math.random() * 0.2
            // }}
            // whileHover={{
            //     y: -8,
            //     transition: { duration: 0.3, ease: "easeOut" }
            // }}
            // style={{
            //     perspective: 1000,
            //     rotateX,
            //     rotateY,
            // }}
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const centerX = rect.left + rect.width / 2
                const centerY = rect.top + rect.height / 2
                x.set(e.clientX - centerX)
                y.set(e.clientY - centerY)
            }}
            onMouseLeave={() => {
                x.set(0)
                y.set(0)
                setIsHovered(false)
            }}
            onMouseEnter={() => setIsHovered(true)}
            className={`relative rounded-3xl overflow-hidden cursor-pointer group backdrop-blur-sm border transition-all duration-500 ${theme === 'dark'
                    ? 'bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 border-gray-700/50 shadow-2xl shadow-black/40'
                    : 'bg-gradient-to-br from-white/90 via-gray-50/80 to-white/90 border-gray-200/50 shadow-xl shadow-gray-900/10'
                }`}
        >
            {/* Glowing Border Effect */}
            <motion.div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${currentStatus.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                initial={false}
                animate={{ opacity: isHovered ? 0.1 : 0 }}
            />

            {/* Image Section with Overlay Effects */}
            <div className="relative h-52 overflow-hidden">
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative w-full h-full"
                >
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                    />

                    {/* Gradient Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 0.3 : 0.1 }}
                        className={`absolute inset-0 bg-gradient-to-t ${theme === 'dark'
                                ? 'from-gray-900/80 via-transparent to-transparent'
                                : 'from-black/60 via-transparent to-transparent'
                            }`}
                    />
                </motion.div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2">
                    <motion.button
                        onClick={(e) => {
                            e.stopPropagation()
                            setIsLiked(!isLiked)
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${isLiked
                                ? 'bg-red-500/80 text-white shadow-lg shadow-red-500/30'
                                : 'bg-black/30 text-white hover:bg-black/50'
                            }`}
                    >
                        {isLiked ? (
                            <TbHeartFilled className="w-4 h-4" />
                        ) : (
                            <TbHeart className="w-4 h-4" />
                        )}
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2.5 rounded-full bg-black/30 text-white hover:bg-black/50 backdrop-blur-md transition-all duration-300"
                    >
                        <TbShare className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Status Badge */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="absolute top-4 left-4"
                >
                    <div className={`px-3 py-2 rounded-full backdrop-blur-md border bg-gradient-to-r ${currentStatus.bgGradient} ${theme === 'dark' ? 'border-gray-600/30' : 'border-white/30'
                        }`}>
                        <div className="flex items-center gap-2">
                            <StatusIcon className={`w-4 h-4 ${currentStatus.color}`} />
                            <span className={`text-xs font-semibold ${currentStatus.color}`}>
                                {currentStatus.text}
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* Rating Stars */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="absolute bottom-4 left-4 flex items-center gap-1"
                >
                    {[...Array(5)].map((_, i) => (
                        <TbStar
                            key={i}
                            className={`w-3 h-3 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-400'}`}
                        />
                    ))}
                    <span className="text-xs text-white ml-1 font-medium">4.8</span>
                </motion.div>
            </div>

            {/* Content Section */}
            <div className="p-6 space-y-4">
                {/* Title and Location */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                        {title}
                    </h3>

                    <div className={`flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="p-1.5 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20"
                        >
                            <TbMapPin className="w-4 h-4 text-blue-400" />
                        </motion.div>
                        <span className="font-medium">{location}</span>
                        <div className="w-1 h-1 rounded-full bg-gray-400" />
                        <span>{distance}</span>
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="ml-auto p-1.5 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20"
                        >
                            <TbEye className="w-4 h-4 text-green-400" />
                        </motion.div>
                    </div>
                </motion.div>

                {/* Financial Information */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="space-y-3"
                >
                    {/* Market Cap Card */}
                    <div className={`p-4 rounded-2xl bg-gradient-to-r border transition-all duration-300 ${theme === 'dark'
                            ? 'from-blue-500/10 to-cyan-500/10 border-blue-500/20'
                            : 'from-blue-50 to-cyan-50 border-blue-200/50'
                        }`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.6 }}
                                    className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500"
                                >
                                    <TbTrendingUp className="w-5 h-5 text-white" />
                                </motion.div>
                                <div>
                                    <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                                        }`}>
                                        Market Cap
                                    </p>
                                    <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                                        }`}>
                                        ${marketCap}
                                    </p>
                                </div>
                            </div>
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.5, type: "spring" }}
                                className="text-right"
                            >
                                <div className="text-xs text-green-400 font-semibold">+12.5%</div>
                                <div className="text-xs text-gray-400">24h</div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Token Info Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className={`p-3 rounded-xl border transition-all duration-300 ${theme === 'dark'
                                    ? 'bg-gray-800/50 border-gray-700/50'
                                    : 'bg-gray-50/80 border-gray-200/50'
                                }`}
                        >
                            <div className="flex items-center gap-2 mb-1">
                                <TbCoin className="w-4 h-4 text-purple-400" />
                                <span className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                    Token NAV
                                </span>
                            </div>
                            <p className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                                }`}>
                                ${tokenNav}
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className={`p-3 rounded-xl border transition-all duration-300 ${theme === 'dark'
                                    ? 'bg-gray-800/50 border-gray-700/50'
                                    : 'bg-gray-50/80 border-gray-200/50'
                                }`}
                        >
                            <div className="flex items-center gap-2 mb-1">
                                <TbChartLine className="w-4 h-4 text-orange-400" />
                                <span className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                                    }`}>
                                    Price
                                </span>
                            </div>
                            <p className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                                }`}>
                                ${currentPrice}
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r ${currentStatus.gradient} 
                        shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group`}
                >
                    <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        <StatusIcon className="w-5 h-5" />
                        View Details
                    </span>
                </motion.button>
            </div>
        </motion.div>
    )
}