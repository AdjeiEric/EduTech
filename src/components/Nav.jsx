import React from 'react'
import {Link, BrowserRouter, Route, Routes} from "react-router-dom";

const Nav = () => {
    const navLinks = BrowserRouter(Routes(
        <Route path="/" element={<Link to="/">Home</Link>} />,
        <Route path="/about" element={<Link to="/about">About</Link>} />,
        <Route path="/contact" element={<Link to="/contact">Contact</Link>} />
    ));

  return (
    <div>Nav</div>
  )
}

export default Nav