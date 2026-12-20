import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import About from "./pages/About";
import Program from "./pages/Program";
import Instructions from "./pages/Instructions";
import Submissions from "./pages/Submissions";
import Registration from "./pages/Registration";
import AdvisoryBoard from "./pages/AdvisoryBoard";
import PlanTravel from "./pages/PlanTravel";
import ReachUs from "./pages/ReachUs";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/program" element={<Program />} />
          <Route path="/registration" element={<Instructions />} />
          <Route path="/submissions" element={<Submissions />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/advisory-board" element={<AdvisoryBoard />} />
          <Route path="/plan-travel" element={<PlanTravel />} />
          <Route path="/reach-us" element={<ReachUs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
