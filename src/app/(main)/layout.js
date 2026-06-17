import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-2 min-h-screen">
        {children}
      </main>

      <Footer/>
    </>
  );
}
