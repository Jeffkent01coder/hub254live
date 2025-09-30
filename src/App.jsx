import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Movies from "./pages/Movies.jsx";
import Football from "./pages/Football.jsx";
import Blog from "./pages/Blog.jsx";
import About from "./pages/About.jsx";
import Auth from "./pages/Auth.jsx";

function AppShell() {
  const location = useLocation();
  const isAuth = location.pathname.startsWith("/auth");
  return (
    <>
      {!isAuth && <Navbar />}
      <main className={isAuth ? "min-h-screen" : "min-h-[60vh]"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/football" element={<Football />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>
      {!isAuth && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
