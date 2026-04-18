
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata = {
  title: "Instane",
  description: "A powerful AI assistant for your daily tasks.",
}


export default function RootLayout({
  children,
}) {
  return (
    <html
      lang="en"
    >
      <body className={``}>
        {/* header */}

        <ThemeProvider>{children}</ThemeProvider>

        {/* footer */}
      </body>
    </html>
  )
}
