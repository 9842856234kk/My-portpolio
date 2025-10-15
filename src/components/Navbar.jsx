import { IoSettingsOutline } from "react-icons/io5";
import kp from "/kp.jpg";

export default function Navbar() {
  return (
    <div className="flex justify-between  text-white items-center px-4 bg-pink-500 h-15">
      <div className=" h-15 flex items-start justify-left">
        <img className="h-14 p-1 w-15 rounded-full flex-col" src={kp} alt="" />
        <div className="flex-col px-2 justify-left items-start">
          <h1 className="text-left">Krishna Prasad koirala</h1>
          <p className="text-gray-300 text-sm">krishnakoirala2001@gmail.com</p>
        </div>
      </div>
      <div>Home</div>
      <div className=" flex items-center gap-2">
        <IoSettingsOutline />
        Setting
      </div>
    </div>
  );
}
