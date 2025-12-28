import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { getUser } from "./redux/slice/loginSlice";


export default function Login() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB;

  const users = useSelector((store) => store.user.userClient);

  const [formValue, setFormValue] = useState({
    userEmail: "",
    userPassword: ""
  });

  const getOrSetFormValue = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  const loginAccount = (e) => {
    e.preventDefault();

    axios
      .post(`${apiBaseUrlWeb}userauth/login`, formValue)
      .then((res) => res.data)
      .then((resFinal) => {
        if (resFinal.status === 1) {
          toast.success(resFinal.msg);

          const obj = {
            id: resFinal.data._id,
            userEmail: resFinal.data.userEmail
          };

          dispatch(
            getUser({
              userClient: obj,
              tokenClient: resFinal.token
            })
          );

          setTimeout(() => {
            navigate("/");
          }, 1000);

        } else {
          toast.error(resFinal.msg);
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Login failed. Try again");
      });
  };


  useEffect(() => {
    if (users) {
      navigate("/");
    }
  }, [users, navigate]);

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 to-blue-600 p-4">
      <ToastContainer />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 md:p-10"
      >
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-2">
          Welcome Back
        </h2>

        <p className="text-gray-600 text-center mb-6">
          Login to continue your journey with MarsGenix
        </p>

        <form onSubmit={loginAccount} className="space-y-4">

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="userEmail"
              onChange={getOrSetFormValue}
              value={formValue.userEmail}
              placeholder="Enter your email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="userPassword"
              onChange={getOrSetFormValue}
              value={formValue.userPassword}
              placeholder="Enter your password"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-indigo-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="cursor-pointer w-full bg-indigo-700 text-white py-3 text-lg rounded-lg hover:bg-indigo-800 shadow-md transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-700 font-semibold hover:underline"
          >
            Register
          </Link>

        </p>
        <p className="text-center text-gray-600 mt-2">
          Helper Account?{" "}
          <a
            onClick={() =>
              window.open(
                "https://margenix-service-helper-frontend.vercel.app",
                "_blank"
              )}
            className="text-indigo-700 font-semibold hover:underline cursor-pointer"
          >
            Login
          </a>
        </p>

        <p className="text-center text-gray-600 mt-1">
          Admin Account?{" "}
          <a
          onClick={() =>
              window.open(
                "https://margenix-service-admin-fronttend.vercel.app",
                "_blank"
              )}
           
            className="text-indigo-700 font-semibold hover:underline cursor-pointer"
          >
            Login
          </a>
        </p>
      </motion.div>
    </section>
  );
}
