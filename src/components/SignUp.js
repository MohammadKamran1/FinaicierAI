import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";

const SignUp = ({setShowForm}) => {

    const navigate = useNavigate();

    const [password1, showPassword1] = useState(false);
    const [password2, showPassword2] = useState(false);

    const [formData, setFormData] = useState({firstName:"", lastName:"", email:"", password:"", confirmPassword:""});
  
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
        if(formData.password !== formData.confirmPassword){
            toast.error("Password should be same");
            return;
        } else{
            navigate("/app/dashboard");
        }
        toast.success("Account Created Successfully");
        setShowForm(false);
        console.log(data);
        setFormData({firstName:"",lastName:"",email:"",password:"",confirmPassword:""});
    }
  
    return (
      <form onSubmit={submitHandler} className="border rounded-2xl p-3 bg-white">
          <div className="text-start flex gap-4 p-2">
              <label>
                  <p className="text-lg">First Name <sup className="text-red-600">*</sup></p>
                  <input type="text" className="w-full p-2 border border-black rounded-lg mt-1 text-black"
                  required
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={changeHandler}
                  />
              </label>

              <label>
                  <p className="text-lg">LastName <sup className="text-red-600">*</sup></p>
                  <input type="text" className="w-full p-2 border border-black rounded-lg mt-1 text-black"
                  required
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={changeHandler}
                  />
              </label>
          </div>

          <div className="text-start p-2">
              <label>
                  <p className="text-lg">Email Address <sup className="text-red-600">*</sup></p>
                  <input type="text" className="w-full p-2 border border-black rounded-lg mt-1 text-black"
                  required
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={changeHandler}
                  />
              </label>
          </div>

          <div className="text-start flex gap-4 p-2">
              <label>
                  <p className="text-lg">Password <sup className="text-red-600">*</sup></p>
                  <div className="flex relative items-center">
                    <input className="w-full p-2 border border-black rounded-lg mt-1 text-black"
                    required
                    type={password1 ? ("text") : ("password")}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={changeHandler}
                    />
                    <span onClick={() => showPassword1((prev) => !prev)} className="absolute cursor-pointer right-4 bottom-3">
                            {
                                password1 ? (<FaRegEye/>) : (<FaRegEyeSlash/>)
                            }
                    </span>
                  </div>
              </label>

              <label>
                  <p className="text-lg">Confirm Password <sup className="text-red-600">*</sup></p>
                  <div className="flex relative items-center">
                    <input className="w-full p-2 border border-black rounded-lg mt-1 text-black"
                    required
                    type={password2 ? ("text") : ("password")}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={changeHandler}
                    />
                    <span onClick={() => showPassword2((prev) => !prev)} className="absolute cursor-pointer right-4 bottom-3">
                            {
                                password2 ? (<FaRegEye/>) : (<FaRegEyeSlash/>)
                            }
                    </span>
                  </div>
              </label>
          </div>
  
          <div className="">
              <button type="submit" className="bg-yellow-400 text-white hover:bg-yellow-500 duration-300 
                    m-4 p-2 pl-8 pr-8 rounded-md"> Sign Up
              </button>
          </div>
          
      </form>
    )
}

export default SignUp
