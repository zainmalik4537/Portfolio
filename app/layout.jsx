// app/layout.jsx
import './globals.css'  // This imports all the CSS we just created

export const metadata = {
  title: 'Mohammed Ashraf - Portfolio',
  description: 'CSE Student | Aspiring Software Developer | AI Explorer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-white dark:bg-gray-900 transition-colors duration-300">
        {children}
      </body>
    </html>
  )
}