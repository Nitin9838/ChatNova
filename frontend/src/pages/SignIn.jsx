import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addAuth } from "../redux/slices/authSlice";
import { checkValidSignInFrom } from "../utils/validate";
import { PiEye, PiEyeClosedLight } from "react-icons/pi";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [load, setLoad] = useState("");
  const [isShow, setIsShow] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logInUser = (e) => {
    toast.loading("Signing in...");
    e.target.disabled = true;

    fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => response.json())
      .then((json) => {
        setLoad("");
        e.target.disabled = false;
        toast.dismiss();

        if (json.token) {
          localStorage.setItem("token", json.token);
          dispatch(addAuth(json.data));
          navigate("/");
          toast.success(json?.message);
        } else {
          toast.error(json?.message);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoad("");
        toast.dismiss();
        toast.error("Error : " + error.code);
        e.target.disabled = false;
      });
  };

  const handleLogin = (e) => {
    if (email && password) {
      const validError = checkValidSignInFrom(email, password);
      if (validError) {
        toast.error(validError);
        return;
      }
      setLoad("Loading...");
      logInUser(e);
    } else {
      toast.error("Required: All Fields");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h2>

        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={isShow ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span
                onClick={() => setIsShow(!isShow)}
                className="absolute right-4 top-3 cursor-pointer text-gray-500"
              >
                {isShow ? (
                  <PiEyeClosedLight size={22} />
                ) : (
                  <PiEye size={22} />
                )}
              </span>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              handleLogin(e);
            }}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {load === "" ? "Sign In" : load}
          </button>

          {/* Links */}
          <div className="flex justify-between text-sm mt-3">
            <Link
              to="#"
              className="text-gray-500 hover:text-blue-600 transition"
            >
              Forgot Password?
            </Link>

            <Link
              to="/signup"
              className="text-blue-600 hover:underline font-medium"
            >
              Create Account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
