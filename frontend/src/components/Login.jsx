import  { useState } from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../redux/userSlice';

const Login = () => {
  const [user, setUser] = useState({ username: '', password: '' });
  const [successMsg, setSuccessMsg] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log("Sending user:", user);
    try {
      const res = await axios.post('http://localhost:8000/api/v1/user/login', user, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      dispatch(setAuthUser(res.data.user));
      setSuccessMsg('✅ Login successful!');
      setTimeout(() => navigate('/'), 1000);

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
      console.error("Error during login:", error);
    }
    setUser({ username: '', password: '' });
  };

  return (
    <>
      <div className="min-w-96 mx-auto  backdrop-blur-lg bg-opacity-10 gap-1">
        <div className="shadow-lg rounded-xl focus:ring-2 p-8 max-w-md border bg-clip-padding backdrop-filter ">
          <h1 className="text-3xl font-bold text-center text-white">Login</h1>
          <br />
          <form onSubmit={onSubmitHandler} action="">
            <div className="">
              <label className='label p-2'>
                <span className='text-base label-text text-white '><b>User</b></span>
              </label>
              <input
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                type="text"
                placeholder="Username"
                className="input input-bordered w-full h-10 rounded-md pl-2 " />
            </div>
            <br />
            <div className="">
              <label className='label p-2'>
                <span className='text-base label-text text-white'><b>Password</b></span>
              </label>
              <input
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                type="password"
                placeholder="Password"
                className="input input-bordered w-full h-10 rounded-md pl-2" />
            </div>
            <br />
            <p className="my-2 text-center">Don't have an account?<Link to="/signUp"><u>SignUp</u></Link></p>
            <div>
              <button type="submit" className="btn btn-block btn-md mt-2 bg-gray-300 text-black border size-11 border-black rounded-md w-full hover:bg-gray-400">
                Login</button>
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
  )
}

export default Login