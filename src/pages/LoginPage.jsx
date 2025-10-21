import React from 'react'
import { useState } from 'react'
import axios from "axios";
import { BaseUrl } from '../constants/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
const LoginPage = () => {

  const [email, setEmail] = useState("sangammunde27@gmail.com");
  const [password, setPassword] = useState("Sangam@wsad");
  const navigate = useNavigate();




  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);

    try {
      // here we can call the api for login
      const response = await axios.post(BaseUrl + "/user/login", { email, password }, {
        // withCredentials: true
      })
      console.log(response?.data)
      localStorage.setItem("user", JSON.stringify(response?.data));
      if (response?.data?.success) {
        navigate("/");
        toast.success("Login Successful");
      }


    } catch (error) {
      console.log("Error while login ", error?.response?.data?.message)
    }
  }


  return (
    <div className='mx-2 px-2 w-full flex justify-center items-center ' >

      <form className='flex flex-col mt-2 gap-4 ' onSubmit={handleSubmit}>

        <div className='flex gap-4'>
          <label htmlFor="email">Email:</label>
          <input id='email' className='bg-slate-200 w-full rounded-md px-2' type="email" placeholder='Enter the Email' name='email' onChange={e => setEmail(e.target.value)} value={email} />
        </div>

        <div className='flex gap-4'>
          <label htmlFor="password">Password:</label>
          <input type="password" id='password' className='bg-slate-200 rounded-md px-2' placeholder='Enter the Password' name='password' onChange={e => setPassword(e.target.value)} value={password} />

        </div>
        <button className='bg-blue-500 px-2 py-1 rounded-md w-fit self-center hover:bg-blue-800 cursor-pointer'>login</button>

      </form>


    </div>
  )
}

export default LoginPage