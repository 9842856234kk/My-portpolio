import { Link } from "react-router-dom";
import Home from "../pages/Home";
import Experiment from "../pages/Experience";
import Qualification from "../pages/Qualification";
import Skills from "../pages/Skills";
import User from "../pages/User";
export default function Sidebar() {
  function handleClicked() {
    alert("Cliked");
  }
  return (
    <div className="h-screen w-60 bg-purple-500 p-6" onClick={handleClicked}>
      {" "}
      <Link to="/">
        <br />
        <button className="border-2 text-center border-black w-40 h-10 hover:bg-amber-400 cursor-pointer text-white">
          Home
        </button>
      </Link>
      <br />
      <br />
      <Link to="/User">
        <button
          className="border-2 text-center border-black w-40 h-10 hover:bg-amber-400 cursor-pointer text-white"
          onClick={handleClicked}
        >
          User
        </button>
      </Link>
      <br />
      <br />
      <Link to="/Skills">
        <button
          className="border-2 text-center border-black w-40 h-10 hover:bg-amber-400 cursor-pointer text-white"
          onClick={handleClicked}
        >
          Skills
        </button>
      </Link>
      <br />
      <br />{" "}
      <Link to="/Experience">
        <button
          className="border-2 text-center border-black w-40 h-10 hover:bg-amber-400 cursor-pointer text-white"
          onClick={handleClicked}
        >
          Experience
        </button>
      </Link>
      <br />
      <br />{" "}
      <Link to="/Qualification">
        <button
          className="border-2 text-center border-black w-40 h-10 hover:bg-amber-400 cursor-pointer text-white"
          onClick={handleClicked}
        >
          Qualification
        </button>
      </Link>
      <br />{" "}
      <div
        className="my-20 border-2 text-center border-black w-40 h-10 hover:bg-red-400 cursor-pointer text-white"
        onClick={handleClicked}
      >
        <button className=" ">Log-out</button>
      </div>
    </div>
  );
}
