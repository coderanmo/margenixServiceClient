import axios from "axios";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";

export default function Register() {
  //let [otpBox, setOtpBox] = useState(false)
    let apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB
    let navigate = useNavigate()
    let [formValue, setFormValue] = useState({
        userName: '',
        userEmail: '',
        userPhone: '',
        userPassword: '',
        usercPassword: '',
        otp: ''
    })
    //let [resendOtp,setResendOtp]=useState(false)

    let getOrSetFormValue = (e) => {
        let obj = { ...formValue }
        let inputName = e.target.name
        let inputValue = e.target.value
        obj[inputName] = inputValue
        setFormValue(obj)
    }

    let accountRegister = (e) => {
        e.preventDefault()
        axios.post(`${apiBaseUrlWeb}userauth/send-otp`, formValue)
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    setTimeout(()=>{
                        navigate('/login')
                    },2500)
                }
                else {
                    toast.error(resFinal.msg)
                }
            })
    }

   /* let submitOtp = (e) => {
        e.preventDefault()
        axios.post(`${apiBaseUrlWeb}userauth/register`,formValue)
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    setTimeout(() => {
                        navigate('/login')
                    }, 2500)
                }
                else {
                    toast.error(resFinal.msg)
                }
            })
    }*/
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-4">
            <ToastContainer />
            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-xl space-y-4">

                <h2 className="text-2xl font-bold text-center">
                    User Register
                </h2>

                <form onSubmit={accountRegister} className='bg-white w-full max-w-md  space-y-4'>
                    <input
                        type="text"
                        name="userName"
                        onChange={getOrSetFormValue}
                        value={formValue.userName}
                        placeholder="User Name"
                        className="w-full px-4 py-3 border-2 rounded-lg
          focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
          outline-none transition"
                    />

                    <input
                        type="email"
                        name="userEmail"
                        onChange={getOrSetFormValue}
                        value={formValue.userEmail}
                        placeholder="User Email"
                        className="w-full px-4 py-3 border-2 rounded-lg
          focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
          outline-none transition"
                    />

                    <input
                        type="tel"
                        name="userPhone"
                        onChange={getOrSetFormValue}
                        value={formValue.userPhone}
                        placeholder="user Phone"
                        className="w-full px-4 py-3 border-2 rounded-lg
          focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
          outline-none transition"
                    />

                    <input
                        type="password"
                        name="userPassword"
                        onChange={getOrSetFormValue}
                        value={formValue.userPassword}
                        placeholder="Password"
                        className="w-full px-4 py-3 border-2 rounded-lg
          focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
          outline-none transition"
                    />

                    <input
                        type="password"
                        name="usercPassword"
                        onChange={getOrSetFormValue}
                        value={formValue.usercPassword}
                        placeholder="Confirm Password"
                        className="w-full px-4 py-3 border-2 rounded-lg
          focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
          outline-none transition"
                    />

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700
          text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                    >
                       Register  
                    </button>
                </form>


            </div >
        </div >
    );
}
