import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Items from "./Items";
import Sidebar from "./Sidebar";
import RightBar from "./RightBar";
import Home from "./Home";
import HtmlIntro from "./HtmlIntro";
import Footer from "./Footer";

function App() {
  return (
    <BrowserRouter>
      {/* Top */}
      <div className="sticky top-0 z-50 no-scrollbar">
        <Navbar />
        <Items />
      </div>

      {/* Body */}
      <div className="flex h-screen overflow-hidden ">
        {/* Left Sidebar */}
        <div className="w-1/5 bg-gray-100 p-3 h-full overflow-y-auto no-scrollbar">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="w-3/5 p-5 h-full overflow-y-auto no-scrollbar">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/html-intro" element={<HtmlIntro />} />
          </Routes>
        </div>

        {/* Right Sidebar */}
        <div className="w-1/5 bg-gray-100 p-3 h-full overflow-y-auto no-scrollbar">
          <RightBar />
        </div>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
