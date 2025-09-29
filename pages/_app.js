import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/Navbar";
import MyThemeProvider from "@/providers/ThemeProvider";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {

  return (
    <MyThemeProvider>
      <div className={`flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300`} suppressHydrationWarning>
        <Sidebar />

        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 bg-white dark:bg-gray-800 transition-colors duration-300">
            <Component {...pageProps} />
          </main>
        </div>
      </div>
    </MyThemeProvider>
  );
}
