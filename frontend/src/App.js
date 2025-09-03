import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from './components/Login';
import HomePage from './components/HomePage';
import SignUp from './components/SignUp';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setOnlineUsers } from './redux/userSlice';
import { initSocket, closeSocket, getSocket } from './socket';

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/signUp", element: <SignUp /> },
  { path: "/login", element: <Login /> },
]);

function App() {
  const { authUser } = useSelector(store => store.user);
  const dispatch = useDispatch();

  useEffect(() => {
    if (authUser) {
      const socket = initSocket(authUser._id);

      socket.on("getOnlineUsers", (onlineUsers) => {
        dispatch(setOnlineUsers(onlineUsers));
      });

      return () => closeSocket();
    } else {
      closeSocket();
    }
  }, [authUser, dispatch]);

  return (
    <div className="h-screen flex items-center justify-center p-4 overflow-hidden">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
