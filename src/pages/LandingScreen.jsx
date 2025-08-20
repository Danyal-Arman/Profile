import React from "react";
import { useNavigate } from "react-router-dom";

const LandingScreen = () => {
    const navigate = useNavigate()
  return (
    <div className="flex flex-col h-full justify-end">
        <div className="mx-5 space-y-2 ">
          <h2 className="text-xl font-bold ">Welcome to PopX</h2>
          <p className="text-gray-500 font-semibold">
            Lorem, ipsum dolor sit amet, <br /> consectetur adipisicing elit.
          </p>
        </div>
        <div className="flex flex-col gap-4 mx-5 my-8">
          <button onClick={()=>navigate("/sign-up")} className="bg-violet-700 text-white p-2 rounded-md">
            Create Account
          </button>
          <button onClick={()=>navigate("/login")} className="bg-violet-300 text-black p-2 rounded-md font-semibold">
            Already Registered?Login
          </button>
        </div>
    </div>
  );
};

export default LandingScreen;
