import { NavLink } from "react-router-dom";

const Register = () => {
  return (
    <div className=" min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form className="w-full max-w-[480px] bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex flex-col gap-3">
          <label className="font-normal text-xl" htmlFor="name">
            Name
          </label>
          <input
            className="text-sm text-gray-400 p-3 rounded-xl border border-gray-300 "
            type="text"
            value={"name"}
            id="name"
            placeholder="name"
          />
          <label className="font-normal text-xl" htmlFor="email">
            Email
          </label>
          <input
            className="text-sm text-gray-400 p-3 rounded-xl border border-gray-300 "
            type="email"
            value={"email"}
            id="email"
            placeholder="email"
          />
          <label className="font-normal text-xl" htmlFor="password">
            Password
          </label>
          <input
            className="text-sm text-gray-400 p-3 rounded-xl border border-gray-300 "
            type="password"
            value={"password"}
            id="password"
            placeholder="password"
          />
        </div>
        <button className="px-8 py-4 w-full rounded-lg bg-orange-500 hover:bg-orange-600 mt-5">
          Register
        </button>
        <p className="mt-3 text-center">
          Already have an Account?
          <span className="text-bold text-orange-500">
            <NavLink to={"/login"}>Login</NavLink>
          </span>
        </p>
      </form>
    </div>
  );
};
export default Register;
