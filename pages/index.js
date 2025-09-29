import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 bg-white text-gray-800">
        <h1 className="text-4xl font-bold mb-4">Loading...</h1>
      </div>
    );
  }
  return (
    <div className={`w-full min-h-full flex flex-col items-center justify-center p-6 ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>
      <h1 className={`${geistSans.className} text-4xl font-bold mb-4`}>Welcome to My Website</h1>
      <p className={`${geistMono.className} text-lg text-center max-w-2xl mb-8`}>
        This is a sample paragraph demonstrating the use of custom fonts in a Next.js application with dark mode support.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <div className="p-6 rounded-lg bg-gray-100 dark:bg-gray-800 transition-colors duration-300">
          <h2 className="text-xl font-semibold mb-2">Theme Information</h2>
          <p className="text-sm">Current theme: <span className="font-semibold">{theme}</span></p>
          <p className="text-sm mt-2">Background should change based on theme</p>
        </div>

        <div className="p-6 rounded-lg bg-blue-50 dark:bg-blue-900/30 transition-colors duration-300">
          <h2 className="text-xl font-semibold mb-2 text-blue-800 dark:text-blue-200">Color Test</h2>
          <p className="text-sm text-blue-600 dark:text-blue-300">This card should change colors in dark mode</p>
          <div className="mt-3 w-full h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded"></div>
        </div>
      </div>

      <div className="mt-8 p-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
        <p className="text-sm font-medium">Test Instructions:</p>
        <p className="text-xs mt-1">Click the theme toggle button in the sidebar to switch between light and dark modes.</p>
      </div>
    </div>
  );
}
