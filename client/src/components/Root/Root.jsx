import { Outlet } from "react-router";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

const Root = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Main content */}
      <div className="flex-1 flex justify-center mx-10">
        <Outlet />
      </div>
      
      <Footer />
    </div>
  );
};

export default Root;
