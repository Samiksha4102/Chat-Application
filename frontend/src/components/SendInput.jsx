import { useState } from 'react';
import { MdSend } from "react-icons/md";
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../redux/messageSlice';
import { getSocket } from "../socket";

function SendInput() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { selectedUser } = useSelector(store => store.user);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || !selectedUser) return;

    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/message/send/${selectedUser._id}`,
        { message },
        { withCredentials: true }
      );

      const newMsg = res?.data?.newMessage;
      if (newMsg) dispatch(addMessage(newMsg));

      const socket = getSocket();
      if (socket) socket.emit("sendMessage", newMsg);

    } catch (err) {
      console.error("Error sending message:", err);
    }

    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className='px-4 my-3'>
      <div className='w-full relative'>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          placeholder='Send a Message...'
          className='border text-sm rounded-lg block w-full bg-gray-600 text-white p-3 border-zinc-500'
        />
        <button type='submit' className='absolute flex inset-y-0 end-0 items-center pr-2'>
          <MdSend />
        </button>
      </div>
    </form>
  );
}

export default SendInput;
