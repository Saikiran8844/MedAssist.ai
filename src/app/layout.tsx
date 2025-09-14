import "./globals.css";
import Navbar from "../component/Navbar";

export const metadata = {
  title: "MediAssist.AI",
  description: "Intelligent Medical Report Companion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative bg-main-page bg-cover bg-no-repeat bg-fixed">
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b  backdrop-blur-sm -z-10"></div>

        <Navbar />

        <main className="container mx-auto px-6 py-10 relative z-10">
          {children}
        </main>
      </body>

    </html>
  );
}
