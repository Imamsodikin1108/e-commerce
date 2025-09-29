import Propertycard from "@/components/Card/Propertycard";
import { useTheme } from "next-themes";

export default function Dashboard() {
    const { theme } = useTheme()

    return (
        <div className={`${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} flex flex-col h-full`}>
            <div className={`grid  md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-4 p-4  transition-colors duration-300`}>
                <Propertycard
                    image={'/house/1.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/2.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/3.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/4.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/denah-1.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/1.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/2.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/3.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/4.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
                <Propertycard
                    image={'/house/denah-1.jpeg'}
                    title={'Cozy Cottage'}
                    location={'123 Main St, Springfield'}
                    distance={'2 miles away'}
                    marketCap={'$1,000,000'}
                    tokenNav={'$100'}
                    currentPrice={'$50'}
                    status={'success'}
                />
            </div>
        </div>

    )
}