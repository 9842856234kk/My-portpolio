import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { Outlet } from "react-router-dom";

export default function Mainlayout() {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
