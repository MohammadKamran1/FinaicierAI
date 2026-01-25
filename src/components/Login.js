import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";

const Login = ({setShowForm}) => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({email:"", password:""});
    const [password, showPassword] = useState(false);

    function changeHandler(event){
        setFormData((prev) => {
            return{
                ...prev,
                [event.target.name] : event.target.value
            }
        })
    }

    function submitHandler(event){
        event.preventDefault();
        const data = {
            ...formData
        }
        toast.success("User LoggedIn")
        console.log(data);
        setShowForm(false);
        navigate("/app/dashboard");
        setFormData({email:"",password:""});
    }

  return (
    <form onSubmit={submitHandler} className="bg-white border p-3 rounded-2xl">
        <div className="text-start p-3">
            <label>
                <p className="text-lg">Email Address <sup className="text-red-600">*</sup></p>
                <input className="w-full border border-black p-2 rounded-lg mt-1 text-black"
                required
                type="text"
                name="email"
                placeholder="Enter your mail"
                value={formData.email}
                onChange={changeHandler}
                />
            </label>
        </div>

        <div className="text-start p-3">
            <label>
                <p className="text-lg">Password <sup className="text-red-600">*</sup></p>
                <div className="flex relative items-center">
                    <input className="w-full border border-black p-2 rounded-lg mt-1 text-black"
                    required
                    type={password ? ("text") : ("password")}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={changeHandler}
                    />
                    <span onClick={() => showPassword((prev) => !prev)} className="absolute cursor-pointer right-4 bottom-3">
                        {
                            password ? (<FaRegEye/>) : (<FaRegEyeSlash/>)
                        }
                    </span>
                </div>
            </label>
        </div>

        <div className="">
            <button type="submit" className="bg-yellow-400 text-white hover:bg-yellow-500 duration-300 m-4 p-2 pl-8 pr-8 rounded-md">Login</button>
        </div>
        
    </form>
  )
}

export default Login
