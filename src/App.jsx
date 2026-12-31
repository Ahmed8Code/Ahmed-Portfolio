import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import StairTransition from "./components/StairTransition";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Resume from "./pages/Resume";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";

function App() {
  return (
    <HashRouter>
      <Header />
      <StairTransition />
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PageTransition>
    </HashRouter>
  );
}

export default App;
