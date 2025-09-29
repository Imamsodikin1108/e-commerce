import { motion, useMotionValue, useTransform } from "framer-motion"
import { useTheme } from "next-themes"
import Image from "next/image"
import { useState } from "react"
import {
    TbHeart,
    TbHeartFilled,
    TbShoppingCart,
    TbStar,
    TbEye,
    TbShare,
    TbTruck,
    TbShield,
    TbTag,
    TbPlus,
    TbMinus,
    TbBolt,
    TbStarFilled
} from "react-icons/tb"

export default function ProductCard({ 
    id = 1,
    image = "/placeholder-product.jpg", 
    title = "Premium Wireless Headphones", 
    brand = "TechBrand",
    category = "Electronics",
    price = 299, 
    originalPrice = 399,
    discount = 25,
    rating = 4.8,
    reviewCount = 156,
    inStock = true,
    isNew = false,
    isBestSeller = true,
    freeShipping = true
}) {
    const { theme } = useTheme()
    const [isLiked, setIsLiked] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [quantity, setQuantity] = useState(1)

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const rotateX = useTransform(y, [-100, 100], [15, -15])
    const rotateY = useTransform(x, [-100, 100], [-15, 15])

    // Calculate discount percentage
    const discountPercentage = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

    const handleAddToCart = () => {
        // Add to cart logic here
        console.log(`Added ${quantity} of product ${id} to cart`)
    }

    const handleQuantityChange = (type) => {
        if (type === 'increase') {
            setQuantity(prev => prev + 1)
        } else if (type === 'decrease' && quantity > 1) {
            setQuantity(prev => prev - 1)
        }
    }

    const renderStars = () => {
        const stars = []
        const fullStars = Math.floor(rating)
        const hasHalfStar = rating % 1 !== 0

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <TbStarFilled key={i} className="w-4 h-4 text-yellow-400" />
            )
        }

        if (hasHalfStar) {
            stars.push(
                <TbStar key="half" className="w-4 h-4 text-yellow-400" />
            )
        }

        const remainingStars = 5 - Math.ceil(rating)
        for (let i = 0; i < remainingStars; i++) {
            stars.push(
                <TbStar key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
            )
        }

        return stars
    }

    return (
        <motion.div
            style={{ x, y, rotateX, rotateY, z: 100 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`group relative w-[430px] h-fit rounded-3xl overflow-hidden cursor-pointer perspective-1000 ${
                theme === 'dark'
                    ? 'bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 border border-gray-700/50'
                    : 'bg-gradient-to-br from-white/95 via-gray-50/95 to-white/95 border border-gray-200/50'
            } backdrop-blur-xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}
        >
            {/* Product Image Section */}
            <div className="relative h-64 overflow-hidden">
                <motion.div
                    whileHover={{ scale: 1.08 }}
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
                        animate={{ opacity: isHovered ? 0.15 : 0.05 }}
                        className={`absolute inset-0 bg-gradient-to-t ${
                            theme === 'dark'
                                ? 'from-gray-900/60 via-transparent to-transparent'
                                : 'from-black/40 via-transparent to-transparent'
                        }`}
                    />
                </motion.div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <motion.button
                        onClick={(e) => {
                            e.stopPropagation()
                            setIsLiked(!isLiked)
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${
                            isLiked
                                ? 'bg-red-500/90 text-white shadow-lg shadow-red-500/30'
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

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2.5 rounded-full bg-black/30 text-white hover:bg-black/50 backdrop-blur-md transition-all duration-300"
                    >
                        <TbEye className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {/* Discount Badge */}
                    {discountPercentage > 0 && (
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold shadow-lg"
                        >
                            -{discountPercentage}%
                        </motion.div>
                    )}

                    {/* New Badge */}
                    {isNew && (
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold shadow-lg"
                        >
                            NEW
                        </motion.div>
                    )}

                    {/* Best Seller Badge */}
                    {isBestSeller && (
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-lg flex items-center gap-1"
                        >
                            <TbBolt className="w-3 h-3" />
                            BESTSELLER
                        </motion.div>
                    )}
                </div>

                {/* Stock Status */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="absolute bottom-4 left-4"
                >
                    <div className={`px-3 py-1.5 rounded-full backdrop-blur-md text-xs font-semibold ${
                        inStock
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                        {inStock ? '✓ In Stock' : '✗ Out of Stock'}
                    </div>
                </motion.div>
            </div>

            {/* Content Section */}
            <div className="p-4 space-y-3">
                {/* Brand and Category */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="flex items-center justify-between"
                >
                    <span className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                        {brand}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                        theme === 'dark' 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'bg-gray-100 text-gray-600'
                    }`}>
                        {category}
                    </span>
                </motion.div>

                {/* Title */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <h3 className={`text-lg font-bold line-clamp-2 transition-colors duration-300 ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                        {title}
                    </h3>
                </motion.div>

                {/* Rating and Reviews */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="flex items-center gap-2"
                >
                    <div className="flex items-center gap-1">
                        {renderStars()}
                    </div>
                    <span className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                        {rating}
                    </span>
                    <span className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                        ({reviewCount} reviews)
                    </span>
                </motion.div>

                {/* Price Section */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="flex items-center gap-3"
                >
                    <span className={`text-2xl font-bold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                        ${price}
                    </span>
                    {originalPrice && originalPrice > price && (
                        <span className={`text-lg line-through ${
                            theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                            ${originalPrice}
                        </span>
                    )}
                    {freeShipping && (
                        <div className="ml-auto flex items-center gap-1 text-green-500 text-xs font-medium">
                            <TbTruck className="w-4 h-4" />
                            Free Shipping
                        </div>
                    )}
                </motion.div>

                {/* Features */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="grid grid-cols-2 gap-4"
                >
                    <div className={`flex items-center gap-2 p-3 rounded-lg ${
                        theme === 'dark' 
                            ? 'bg-gray-800/50' 
                            : 'bg-gray-50'
                    }`}>
                        <TbShield className="w-4 h-4 text-green-500" />
                        <span className={`text-xs ${
                            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                            Warranty
                        </span>
                    </div>
                    <div className={`flex items-center gap-2 p-3 rounded-lg ${
                        theme === 'dark' 
                            ? 'bg-gray-800/50' 
                            : 'bg-gray-50'
                    }`}>
                        <TbTag className="w-4 h-4 text-blue-500" />
                        <span className={`text-xs ${
                            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                            Best Price
                        </span>
                    </div>
                </motion.div>

                {/* Quantity and Add to Cart */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="flex items-center gap-4 pt-4"
                >
                    {/* Quantity Selector */}
                    <div className={`flex items-center rounded-lg border ${
                        theme === 'dark' 
                            ? 'border-gray-600 bg-gray-800/50' 
                            : 'border-gray-200 bg-gray-50'
                    }`}>
                        <button
                            onClick={() => handleQuantityChange('decrease')}
                            className={`p-3 rounded-l-lg transition-colors ${
                                theme === 'dark' 
                                    ? 'hover:bg-gray-700 text-gray-300' 
                                    : 'hover:bg-gray-100 text-gray-600'
                            }`}
                            disabled={quantity <= 1}
                        >
                            <TbMinus className="w-4 h-4" />
                        </button>
                        <span className={`px-4 py-3 text-sm font-medium ${
                            theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                            {quantity}
                        </span>
                        <button
                            onClick={() => handleQuantityChange('increase')}
                            className={`p-3 rounded-r-lg transition-colors ${
                                theme === 'dark' 
                                    ? 'hover:bg-gray-700 text-gray-300' 
                                    : 'hover:bg-gray-100 text-gray-600'
                            }`}
                        >
                            <TbPlus className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Add to Cart Button */}
                    <motion.button
                        onClick={handleAddToCart}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={!inStock}
                        className={`flex-1 py-3 px-6 rounded-xl font-bold text-white transition-all duration-300 relative overflow-hidden group ${
                            inStock
                                ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-xl shadow-lg'
                                : 'bg-gray-400 cursor-not-allowed'
                        }`}
                    >
                        <motion.div
                            className="absolute inset-0 bg-white/20"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                        />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            <TbShoppingCart className="w-5 h-5" />
                            {inStock ? 'Add to Cart' : 'Out of Stock'}
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    )
}