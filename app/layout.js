import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/header"
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] })


export const metadata = {
  title: "CarrerForge- AI career coach",
  description: "",
};

export default function RootLayout({ children }) {
  return (

    <html lang="en" suppressHydrationWarning className={`${inter.className}`}>
      <body className="min-h-full flex flex-col">
        <ClerkProvider appearance={{
          theme: "dark"
        }}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* header */}
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />
            {/* footer */}
            <footer className="bg-muted/50 py-12">
              <div className="container mx-auto text-gray-500 text-center px-4">
                <p>Made with Ramji Gupta</p>
              </div>
            </footer>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>

  );
}
