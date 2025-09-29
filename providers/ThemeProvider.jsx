import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";

export default function MyThemeProvider({ children }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        // Return children with light theme as default during SSR
        return <div suppressHydrationWarning>{children}</div>;
    }

    return (
        <ThemeProvider 
            attribute="class" 
            defaultTheme="dark" 
            enableSystem={false}
            disableTransitionOnChange={false}
            storageKey="theme"
        >
            {children}
        </ThemeProvider>
    );
}
