import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "@/routes/AppRoutes";
import ScrollManager from "@/components/ScrollManager";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
      <Router>
        <div className="grid-backdrop pointer-events-none fixed inset-0" aria-hidden="true" />
        <div className="relative flex min-h-dvh flex-col">
          <Navbar />
          <main className="flex-1">
            <AppRoutes />
          </main>
          <Footer />
        </div>
        <ScrollManager />
      </Router>
    </>
  );
}

export default App;
