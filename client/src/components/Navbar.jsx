import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="flex justify-between items-center px-8 py-4  border-b border-gray-200">
        <div className="text-2xl font-bold">
          News<span className="text-orange-500">Vault</span>
        </div>
        <div className="hidden md:flex items-center gap-6  text-gray-700 font-medium">
          <NavLink to="/" className="hover:text-orange-500  transition">
            Home
          </NavLink>
          <NavLink
            to="/bookmarks"
            className="hover:text-orange-500  transition"
          >
            BookMarks
          </NavLink>
        </div>
        <div>
          <NavLink to={"/login"}>
            <button className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition">
              Login
            </button>
          </NavLink>
        </div>
      </div>
      <div className="flex md:hidden items-center justify-center gap-6 py-4 text-gray-700 font-medium border-b border-gray-200">
        <NavLink to="/" className="hover:text-orange-500 transition">
          Home
        </NavLink>

        <NavLink to="/bookmarks" className="hover:text-orange-500 transition">
          BookMarks
        </NavLink>
      </div>
    </>
  );
};
export default Navbar;
