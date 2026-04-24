
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ConvexClientProvider } from "./ConvexClientProvider"
import Header from "@/components/Header"


export const metadata = {
  title: "Instane",
  description: "A powerful AI assistant for your daily tasks.",
}

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={` bg-linear-to-br from-gray-950 via-zinc-900 to-stone-900 text-white`}>
        {/* header */}
  <Header></Header>
        <ConvexClientProvider>
        <ThemeProvider attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          <main className="relative min-h-screen container mx-auto pt-40 md:pt-32">
            {/* glow */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl"></div>
            </div>

          
          <div className="relative z-10 min-h-[70vh]">{children}</div>
            {/* footer */}
            <footer className="border-t border-gray-800/50 py-8 px-6 max-w-7xl mx-auto"><div className="text-sm text-gray-400">
              Flow With Shehab
            </div></footer>
            
          </main>
        </ThemeProvider>
        </ConvexClientProvider>
      
      </body>
    </html>
  )
}
