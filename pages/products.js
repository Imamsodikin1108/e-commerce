import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import ProductCard from "../components/Card/ProductCard";

export default function Products() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center  text-gray-800">
                <h1 className="text-2xl font-bold">Loading...</h1>
            </div>
        );
    }

    // Sample product data
    const sampleProducts = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop&auto=format",
            title: "Premium Wireless Headphones",
            brand: "TechBrand",
            category: "Electronics",
            price: 299,
            originalPrice: 399,
            rating: 4.8,
            reviewCount: 156,
            inStock: true,
            isNew: false,
            isBestSeller: true,
            freeShipping: true
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=400&fit=crop&auto=format",
            title: "Running Shoes Pro",
            brand: "SportsBrand",
            category: "Shoes",
            price: 159,
            originalPrice: 199,
            rating: 4.6,
            reviewCount: 89,
            inStock: true,
            isNew: true,
            isBestSeller: false,
            freeShipping: true
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop&auto=format",
            title: "Smart Watch Series X",
            brand: "TechBrand",
            category: "Wearables",
            price: 449,
            originalPrice: null,
            rating: 4.9,
            reviewCount: 234,
            inStock: false,
            isNew: true,
            isBestSeller: true,
            freeShipping: false
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=400&fit=crop&auto=format",
            title: "Designer Sunglasses",
            brand: "FashionBrand",
            category: "Accessories",
            price: 189,
            originalPrice: 249,
            rating: 4.4,
            reviewCount: 67,
            inStock: true,
            isNew: false,
            isBestSeller: false,
            freeShipping: true
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=400&fit=crop&auto=format",
            title: "Wireless Earbuds Pro",
            brand: "AudioBrand",
            category: "Electronics",
            price: 179,
            originalPrice: 229,
            rating: 4.7,
            reviewCount: 145,
            inStock: true,
            isNew: false,
            isBestSeller: true,
            freeShipping: true
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=400&fit=crop&auto=format",
            title: "Gaming Mechanical Keyboard",
            brand: "GamerBrand",
            category: "Gaming",
            price: 129,
            originalPrice: 169,
            rating: 4.5,
            reviewCount: 98,
            inStock: true,
            isNew: true,
            isBestSeller: false,
            freeShipping: true
        },
        {
            id: 7,
            image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500&h=400&fit=crop&auto=format",
            title: "Luxury Leather Handbag",
            brand: "FashionBrand",
            category: "Accessories",
            price: 349,
            originalPrice: 499,
            rating: 4.9,
            reviewCount: 76,
            inStock: false,
            isNew: true,
            isBestSeller: false,
            freeShipping: false
        },
        {
            id: 8,
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop&auto=format",
            title: "Professional DSLR Camera",
            brand: "PhotoBrand",
            category: "Photography",
            price: 1199,
            originalPrice: 1499,
            rating: 4.7,
            reviewCount: 54,
            inStock: true,
            isNew: false,
            isBestSeller: true,
            freeShipping: true
        }
    ];

    return (
        <div className={`min-h-screen py-2 px-2 transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'
            }`}>
            <div className="w-full mx-auto">
                {/* Products Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 justify-items-center">
                    {sampleProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            {...product}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}