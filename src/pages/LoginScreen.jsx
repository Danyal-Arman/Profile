import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginScreen = () => {
  const [inputData, setInputData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };

  const disableUntil =
    inputData.email.length === 0 || inputData.password.length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };
  return (
    <div className="">
      <div className="mx-5 space-y-2 my-6">
        <h2 className="text-xl font-bold ">
          Signin to your <br /> PopX account
        </h2>
        <p className="text-gray-500 font-semibold ">
          Lorem ipsum dolor sit amet,
          <br /> consectetur adipisicing elit.
        </p>
      </div>

      <div className="mx-5 ">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-5"
          action=""
        >
          <div className="relative ">
            <input
              type="email"
              id="email"
              name="email"
              value={inputData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="w-full px-3 py-2  border-2  rounded-md "
              required
            />
            <label
              htmlFor="email"
              className="absolute -top-2 left-3 bg-white px-2 text-sm font-semibold text-violet-600 rounded-md"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              name="password"
              id="password"
              value={inputData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border-2 rounded-md"
              placeholder="Enter password"
              required
            />
            <label
              className="absolute -top-3 left-5 bg-white pr-4 pl-2 rounded-md text-violet-600 font-semibold"
              htmlFor="password"
              placeholder="Enter Password"
            >
              Password <span className="text-red-500">*</span>
            </label>
          </div>
          <button
            type="submit"
            className={`w-full font-semibold py-3 rounded-md mt-4  ${
              disableUntil
                ? "bg-zinc-300 text-white"
                : "bg-purple-500 hover:bg-purple-400"
            }`}
            disabled={disableUntil}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
