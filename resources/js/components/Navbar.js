import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-purple-700 p-4 text-white flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🐾 Pawfect Petshop</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:bg-purple-500 px-3 py-2 rounded">Home</Link>
        <Link to="/about" className="hover:bg-purple-500 px-3 py-2 rounded">About</Link>
        <Link to="/contact" className="hover:bg-purple-500 px-3 py-2 rounded">Contact</Link>
        <Link to="/manager" className="hover:bg-purple-500 px-3 py-2 rounded">Manager</Link>
      </div>
    </nav>
  );
}

export default Navbar;
