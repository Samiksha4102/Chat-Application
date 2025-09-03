import React from 'react'
import { BiSearchAlt2 } from "react-icons/bi";
import OtherUsers from './OtherUsers';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { setAuthUser, setOtherUsers } from '../redux/userSlice';



const Sidebar = () => {
  const [search, setSearch] = useState("");
  const {otherUsers}= useSelector(store=>store.user);
  const dispatch= useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/v1/user/logout');
      navigate("/login");
      toast.success(res.data.message);
      dispatch(setAuthUser(null));
    }
    catch (err) {
      console.error("Logout failed", err);
    }
  }

  const searchSubmitHandler= (e)=>{
    e.preventDefault();
    alert("search");
    const conversationUser = otherUsers?.find(user=>user.fullName.toLowerCase().includes(search.toLowerCase()));
      if(conversationUser){
        dispatch(setOtherUsers([conversationUser]));
      }else{
        toast.error("User not found!");
      }
  }

  return (
    <div className='flex flex-col w-72 p-4 rounded-lg shadow-md h-full'>
      <form onSubmit={searchSubmitHandler} action="" className='flex gap-1 mb-3 h-9'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='input input-bordered rounded-md w-full size-full'
          type="text"
          placeholder='Search...' />
        <button type='submit' className='btn btn-square bg-slate-400 btn-ghost rounded-md hover:bg-slate-300'>
          <BiSearchAlt2 className='w-8 h-6 outline-none' />
        </button>
      </form>
      <div className=' dvider px-3 flex flex-col flex-1 overflow-hidden'>
        <div className='flex-1 overflow-y-auto'>
          <OtherUsers />
        </div>
        <div className='mt-2'>
          <button onClick={logoutHandler} className='btn btn-sm w-full bg-slate-300 rounded-md h-10'>Logout</button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar