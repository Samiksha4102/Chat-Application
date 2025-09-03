import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const SignUp = () => {
  const [user, setUser] = useState({
    fullName: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: ''
  });

  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState("");


  const handleCheckbox = (gender) => {
    setUser({ ...user, gender });
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log("Sending user:", user);
    try {
      const res = await axios.post('http://localhost:8000/api/v1/user/register', user, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      if (res.data.success) {
        navigate('/login');
        toast.success(res.data.message);
      }
      if (res.status === 201) {
        setSuccessMsg("✅ SignUp successful! You can now log in.");
        setTimeout(() => navigate('/login'), 2000);
      }

    } catch (error) {
      toast.error(error.response.data.message);
      console.error("Error during sign up:", error);
    }
    setUser({
      fullName: '',
      username: '',
      password: '',
      confirmPassword: '',
      gender: ''
    });
  };

  return (
    <>
      <div className="min-w-96 mx-auto">
        <div className="shadow-lg rounded-xl focus:ring-2 p-8 max-w-md border bg-gray-200 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10">
          <h1 className="text-3xl font-bold text-center">Sign Up</h1><br />
          <form onSubmit={onSubmitHandler}>
            <div className='pb-3'>
              <label className='label p-2'>
                <span className='text-base label-text'>Full Name</span>
              </label>
              <input
                value={user.fullName}
                onChange={(e) => setUser({ ...user, fullName: e.target.value })}
                type="text"
                placeholder="Full Name"
                className="input input-bordered w-full h-10 rounded-md pl-2"
              />
            </div>
            <div className='pb-3'>
              <label className='label p-2'>
                <span className='text-base label-text'>Username</span>
              </label>
              <input
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                type="text"
                placeholder="Username"
                className="input input-bordered w-full h-10 rounded-md pl-2"
              />
            </div>
            <div className='pb-3'>
              <label className='label p-2'>
                <span className='text-base label-text'>Password</span>
              </label>
              <input
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                type="password"
                placeholder="Password"
                className="input input-bordered w-full h-10 rounded-md pl-2"
              />
            </div>
            <div className='pb-3'>
              <label className='label p-2'>
                <span className='text-base label-text'>Confirm Password</span>
              </label>
              <input
                value={user.confirmPassword}
                onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
                type="password"
                placeholder="Confirm Password"
                className="input input-bordered w-full h-10 rounded-md pl-2"
              />
            </div>

            <div className="flex items-center my-4 pl-2 pb-3">
              <div className="flex items-center gap-2">
                <p>Male</p>
                <input
                  type="checkbox"
                  checked={user.gender === 'male'}
                  onChange={() => handleCheckbox("male")}
                  defaultChecked
                  className="checkbox mx-3 size-5" />
              </div>

              <div className="flex items-center gap-2 ">
                <p>Female</p>
                <input
                  type="checkbox"
                  checked={user.gender === 'female'}
                  onChange={() => handleCheckbox("female")}
                  defaultChecked
                  className="checkbox mx-3 size-5" />
              </div>
            </div>

            <p className="my-2 text-center text-white">Already have an account?<Link to="/login"><u>Login</u></Link></p>
            <div>
              <button type="submit" className="btn btn-block btn-md mt-2 bg-gray-300 text-black border border-black rounded-md w-full hover:bg-gray-400 size-12">
                SignUp</button>
            </div>
          </form>

        </div>
      </div>
      {successMsg && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-green-100 text-green-800 px-6 py-3 rounded-md shadow-md border border-green-300">
          {successMsg}
        </div>
      )}

    </>
  );
};

export default SignUp;
