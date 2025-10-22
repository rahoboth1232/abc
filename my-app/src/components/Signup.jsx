import {  useEffect, useState } from "react";
import AuthInput from "../components/AuthInput";
import Button from "../components/Button";
import { signUpSchema } from "../Hooks/Validation";
import { ArrowRight } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";

const SignUp = () => {
  const [formData, setFormData] = useState({
    userName: "",
    Email: "",
    Password: "",
  
  });

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

const response = await fetch("http://127.0.0.1:8000/api/signup/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    console.log(data,"from data   ");
    alert(JSON.stringify(data));
    Navigate('/Dashboard')

    try {
      await signUpSchema.validate(formData, { abortEarly: false });
      setErrors({});
      console.log("Form submitted:", formData);
      // TODO: send data to backend
    } catch (validationErrors) {
      const errorObj = {};
      validationErrors.inner.forEach((err) => {
        errorObj[err.path] = err.message;
      });
      setErrors(errorObj);
    }
  };




  return (
    <div className="min-h-screen flex bg-[#020617] text-white">
      {/* Left Section */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden">
        <img
          src="https://indcdn.indmoney.com/public/ind-marketing/starbg-1img.png"
          alt="background"
          className="absolute bottom-0 right-0 w-full opacity-30"
        />
        <img
          src="https://indcdn.indmoney.com/cdn/images/fe/2mobimg.avif"
          alt="app"
          className="relative z-10 w-[70%] animate-float"
        />
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col justify-center items-center px-8 sm:px-12 md:px-16">
        <div className="max-w-md w-full bg-[#0f172a]/60 backdrop-blur-lg p-10 rounded-2xl border border-gray-700 shadow-2xl">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Create an Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AuthInput
              label="Name"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              error={errors.Name}
            />
            <AuthInput
              label="Email"
              name="Email"
              type="email"
              value={formData.Email}
              onChange={handleChange}
              error={errors.Email}
            />
            <AuthInput
              label="Password"
              name="Password"
              type="password"
              value={formData.Password}
              onChange={handleChange}
              error={errors.Password}
            />
            

            <Button type="submit" className="w-full flex justify-center items-center">
              Sign Up <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
          </form>


          <p className="text-xs text-gray-500 text-center mt-4">
            By continuing, you agree to our{" "}
            <a href="#" className="underline text-gray-400">
              Terms & Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default (SignUp);
