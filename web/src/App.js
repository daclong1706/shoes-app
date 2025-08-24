import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import AddShoePage from "./pages/AddShoePage";
import ShoesList from "./components/ShoesList";

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/add-shoe">Add New Shoe</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<ShoesList />} />
          <Route path="/add-shoe" element={<AddShoePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
