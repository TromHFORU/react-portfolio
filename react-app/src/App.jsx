import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Weather from "./components/Weather";
import TaskManager from "./components/TaskManager";
import Storefront from "./components/Storefront";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <BrowserRouter>
      <Nav searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route
            path="/projects"
            element={<Projects searchQuery={searchQuery} />}
          />
          <Route path="/weather" element={<Weather />} />
          <Route path="/tasks" element={<TaskManager />} />
          <Route path="/store" element={<Storefront />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;