import "./globals.css";

export const metadata = {
  title: "Product Store",
  description: "My first Next.js project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="border-4 border-red-500 p-4 m-2 flex justify-center">
          <h1>🔴 NAVBAR</h1>
        </nav>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="border-4 border-red-500 p-4 m-2 flex justify-center">
          <h1>🔴 FOOTER</h1>
        </footer>
      </body>
    </html>
  );
}
