import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Hero from "./components/Hero";
import Stats from "./components/StatsCounter";
import About from "./components/About";
import Product from "./components/Product";
import Values from "./components/Values";
import Awards from "./components/Awards";
import Locations from "./components/Locations";
import Features from "./components/Features";
import Buttons from "./components/Buttons";   // ✅ buttons with "Get Started"
import LoginForm from "./components/LoginForm"; // ✅ login form

import "./styles.css";

// Landing Page
const HomePage = () => {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h1>AutoSchedula</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#product">Product</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Sections */}
      <Hero />
      <Stats />
      <About />
      <Product />
      <Values />
      <Awards />
      <Locations />
      <Features />

      

      <footer className="footer"></footer>
    </div>
  );
};

// App with Router
const App = () => {
  return (
    <Router>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<HomePage />} />

        {/* Login page */}
        <Route path="/login" element={<LoginForm />} />
      </Routes>
    </Router>
  );
};

export default App;
