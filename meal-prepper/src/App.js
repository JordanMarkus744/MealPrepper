import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

import "./App.css";

export default function App() {
    return(
        <Router>
			<Navbar />
			<main className="container">
				<Routes>
					<Route path="/" element={<Home />} />
					{/* <Route path="/favorites" element={<Favorites />} /> */}
					{/* <Route path="/orders" element={<Orders />} /> */}
				</Routes>
			</main>
		</Router>
    );
}