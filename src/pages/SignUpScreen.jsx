import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUpScreen = () => {
  const [inputData, setInputData] = useState({
    name: "",
    email: "",
    password: "",
    number: "",
    company: "",
    agency: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };

  const disableUntil =
    inputData.name.length === 0 ||
    inputData.email.length === 0 ||
    inputData.password.length === 0 ||
    inputData.number.length === 0 ||
    inputData.agency.length === 0;

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault()

    navigate("/profile");
  };

  return (
    <div>
      <div className="">
        <div className="mx-5 space-y-2 my-6">
          <h2 className="text-xl font-bold ">
            Create your <br /> PopX account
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
                type="name"
                id="name"
                name="name"
                value={inputData.name}
                onChange={handleChange}
                placeholder="Marry Doe"
                className="w-full px-3 py-2  border-2  rounded-md "
                required
              />
              <label
                htmlFor="name"
                className="absolute -top-2 left-3 bg-white px-2 text-sm font-semibold text-violet-600 rounded-md"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
            </div>

            <div className="relative ">
              <input
                type="number"
                id="number"
                name="number"
                value={inputData.number}
                onChange={handleChange}
                placeholder="7044XXXXXX"
                className="w-full px-3 py-2  border-2  rounded-md "
                required
              />
              <label
                htmlFor="email"
                className="absolute -top-2 left-3 bg-white px-2 text-sm font-semibold text-violet-600 rounded-md"
              >
                Phone number <span className="text-red-500">*</span>
              </label>
            </div>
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
            <div className="relative">
              <input
                type="text"
                name="company"
                id="company"
                value={inputData.company}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 rounded-md"
                placeholder="XYZ Pvt Ltd."
                required
              />
              <label
                className="absolute -top-3 left-5 bg-white pr-4 pl-2 rounded-md text-violet-600 font-semibold"
                htmlFor="Company name"
              >
                Company name <span className="text-red-500">*</span>
              </label>
            </div>
            <div className="space-x-4 space-y-2">
              <label htmlFor="Are you an Agency?">
                Are you an Agency? <span className="text-red-500">*</span>
              </label>
              <br />
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={inputData.agency === "yes"}
                onChange={handleChange}
              />{" "}
              Yes
              <input
                type="radio"
                name="agency"
                value="no"
                checked={inputData.agency === "no"}
                onChange={handleChange}
              />{" "}
              No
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
              SignUp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpScreen;
