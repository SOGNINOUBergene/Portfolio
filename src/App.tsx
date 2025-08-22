import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import CvPage from "./components/CvPage"; // <-- ton composant CV

export default function App() {
  return (
    <Router>
      <Navbar /> {/* toujours visible */}

      <Routes>
        {/* Page principale */}
        <Route
          path="/"
          element={
            <div>
              <div className="p-5 md:px-[2%]">
                <Home />
              </div>
              <About />
              <div className="p-5 md:px-[2%]">
                <Experiences />
                <Projects />
              </div>
            </div>
          }
        />

        {/* Page CV */}
        <Route path="/cv" element={<CvPage />} />
      </Routes>

      <Footer /> {/* toujours visible */}
    </Router>
  );
}
