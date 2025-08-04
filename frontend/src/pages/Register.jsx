import React, { useState } from "react";
import { baseUrl } from "../../api";

const Register = () => {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    if (!inputs.name || !inputs.email || !inputs.password || !inputs.phone) {
      setError("All fields are required.");
      setSuccess("");
      return;
    }

    try {
      await baseUrl.post("/register", inputs);
      setSuccess("User created successfully");
      setError("");
      setInputs({
        name: "",
        email: "",
        password: "",
        phone: "",
      });
    } catch (err) {
      setSuccess("");
      setError(err.message);
    }

    console.log(inputs);
  };

  return (
    <section className="absolute top-1/2 left-1/2 -translate-1/2 w-1/3 h-fit p-8 flex flex-col gap-8 border border-gray-100 shadow rounded">
      <h3 className="font-bold text-2xl">Register</h3>
      <div className="flex flex-col gap-4 w-full">
        <input
          type="text"
          className="w-full border border-gray-200 outline-none rounded py-2 px-4"
          placeholder="Name"
          name="name"
          value={inputs.name}
          onChange={handleChange}
        />
        <input
          type="email"
          className="w-full border border-gray-200 outline-none rounded py-2 px-4"
          placeholder="Email"
          name="email"
          value={inputs.email}
          onChange={handleChange}
        />
        <input
          type="password"
          className="w-full border border-gray-200 outline-none rounded py-2 px-4"
          placeholder="Password"
          name="password"
          value={inputs.password}
          onChange={handleChange}
        />
        <input
          type="text"
          className="w-full border border-gray-200 outline-none rounded py-2 px-4"
          placeholder="Phone"
          name="phone"
          value={inputs.phone}
          onChange={handleChange}
        />
        <button
          onClick={handleRegister}
          className="w-full py-3 bg-main rounded shadow text-white cursor-pointer hover:bg-main/60 active:bg-main"
        >
          Register
        </button>
        {success && <p className="text-green-500">{success}</p>}
        {error && <p className="text-red-500">{error}</p>}
      </div>
    </section>
  );
};

export default Register;
