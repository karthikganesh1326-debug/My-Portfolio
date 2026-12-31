
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import SpaceExperience from "./sections/SpaceExperience";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";
import About from "./sections/About";
import Projects from "./sections/Projects";

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#080612]">

     

        {/* Dark Overlay */}
        <div className="pointer-events-none fixed inset-0 z-0 bg-[#080612]/65" />

        {/* Website Content */}
        <div className="relative z-10">
          <Navbar />

          <Routes>
            <Route path="/" element={<SpaceExperience />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/about" element={<About  />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
