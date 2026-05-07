import { useState } from "react";
import { NavLink } from "react-router-dom";

const Register = () => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${apiUrl}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });
      const data = await res.json();

      console.log(data);
    } catch (error) {
      console.log(error);
    }
    setEmail("");
    setName("");
    setPassword("");
  };
  return (
    <div className="h-[720px]  md:min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[480px] bg-white p-8 rounded-2xl shadow-sm border border-gray-200"
      >
        <div className="flex flex-col gap-3">
          <label className="font-normal text-xl" htmlFor="name">
            Name
          </label>
          <input
            className="text-sm text-gray-400 p-3 rounded-xl border border-gray-300 "
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            id="name"
            placeholder="name"
          />
          <label className="font-normal text-xl" htmlFor="email">
            Email
          </label>
          <input
            className="text-sm text-gray-400 p-3 rounded-xl border border-gray-300 "
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            placeholder="email"
          />
          <label className="font-normal text-xl" htmlFor="password">
            Password
          </label>
          <input
            className="text-sm text-gray-400 p-3 rounded-xl border border-gray-300 "
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
