import React from "react";
import "./App.css";
import One from "./components/One"
import { Route, Routes } from "react-router-dom";
import Market from "./router/Market";
import Spot from "./router/Spot";
import Support from "./router/Support";
import Blog from "./router/Blog";
import Dashboard from "./router/Dashboard";

function App() {
  return (
    <div className="big">
      <div className="big2">
        <One/>
        <Routes>
          <Route path="/Market" element={<Market/>}/>
          <Route path="/Spot" element={<Spot/>}/>
          <Route path="/Support" element={<Support/>}/>
          <Route path="/Blog" element={<Blog/>}/>
          <Route path="/Dashboard" element={<Dashboard/>}/>
        </Routes>
      </div>
    </div>
  );
}

export default App;
