import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Gallery from "./pages/Gallery";
import MemberList from "./pages/MemberList";
import UpdateMember from "./pages/UpdateMember";
import Admin from "./pages/Admin";
import MemberDetail from "./pages/MemberDetail";
import MyCard from "./pages/MyCard";
import OwnerPrint from "./components/OwnerPrint.jsx";
import About from "./pages/About";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cream font-hindi">
        <Navbar />
        <main className="container mx-auto px-0 py-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/members" element={<MemberList />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/update" element={<UpdateMember />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/members/:id" element={<MemberDetail />} />
            <Route path="/my-card" element={<MyCard />} />
            <Route path="/about" element={<About />} />
          </Routes>
          <Footer />
        </main>
      </div>
    </Router>
  );
}

export default App;
