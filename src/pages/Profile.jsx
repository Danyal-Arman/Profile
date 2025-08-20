import React from "react";
import { Camera } from "lucide-react";

const Profile = () => {
  return (
    <div>
      <div className="bg-white w-full flex items-center h-20 px-5 font-semibold">
        <h2>Account Settings</h2>
      </div>
      <div className="flex my-8 gap-8 mx-4">
        <div className="relative">
          <img
            className="w-16 h-16 rounded-full object-cover"
            src="/pic.avif"
            alt=""
          />
          <button className="absolute flex justify-center items-center left-12 top-11 w-6 h-6 bg-purple-600 text-white rounded-full">
            <Camera className="w-4 h-4 " />
          </button>
        </div>
        <div>
          <h1 className="font-bold text-md">Marry Doe</h1>
          <p className="font-medium">Marry@Gmail.com</p>
        </div>
      </div>

      <div className="mx-2">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde maiores
          ab nihil, deserunt praesentium atque temporibus perferendis beatae,
          totam sit quis!
        </p>
      </div>
    </div>
  );
};

export default Profile;
