import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "@/routes/AppRoutes";
import ScrollManager from "@/components/ScrollManager";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import InkCursor from "@/components/InkCursor";
import noise from "@/assets/texture/noise.webp";

function App() {
  return (
    <>
      <InkCursor />
      {/* Texture */}
      <div
        className="fixed inset-0 pointer-events-none z-[1000] opacity-[0.04]"
        style={{ backgroundImage: `url(${noise})` }}
      />
      <div className="reading-progress pointer-events-none fixed inset-x-0 top-0 z-40 h-0.5 bg-brand" aria-hidden="true" />
      <Router>
        <div className="grid-backdrop pointer-events-none fixed inset-0" aria-hidden="true" />
        <div className="relative flex min-h-dvh flex-col">
          <Navbar />
          <main className="flex-1">
            <AppRoutes />
          </main>
          <Footer />
        </div>
        <BackToTop />
        <ScrollManager />
      </Router>
    </>
  );
}

export default App;
