import { Routes, Route } from "react-router-dom";
import Header from "./Header";

import Home from "./Home";
import About from "./About";
import Categories from "./Categories";
import Category from "./Category";
import Register from "./Register";
import Confirmation from "./Confirmation";

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:catId" element={<Category />} />

        <Route path="/register" element={<Register />} />
        <Route path="/confirmation" element={<Confirmation />} />

        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>

      <footer className="container">
        &copy;2022 | <a href="https://red30tech.com/">Red30 Tech</a>
      </footer>
    </div>
  );
}

export default App;
