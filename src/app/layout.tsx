import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50">
        <header className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">Toyota,Honda,Tesla</h1>
          <nav className="flex gap-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-blue-600 text-white text-center p-4 mt-6">
          © 2025 BizTech Solutions
        </footer>
      </body>
    </html>
  );
}
