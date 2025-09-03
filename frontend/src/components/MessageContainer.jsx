import React, { useEffect } from 'react';
import SendInput from './SendInput';
import Messages from './Messages';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice';

const MessageContainer = () => {
  const { selectedUser, authUser } = useSelector(store => store.user);
  const dispatch = useDispatch();

  useEffect(() => {
    return () => dispatch(setSelectedUser(null));
  }, [dispatch]);

  return (
    <>
      {selectedUser ? (
        <div className="md:min-w-[550px] flex flex-col">
          <div className='flex gap-4 items-center bg-zinc-800 text-white px-4 py-3 mb-2 ml-1'>
            <div className="avatar avatar-online">
              <div className='w-12 rounded-full overflow-hidden'>
                <img src={selectedUser?.profilePhoto} alt="userProfile" className="mt-2 mb-2 object-cover w-full h-full" />
              </div>
            </div>
            <div className='flex flex-col flex-1 avatar online'>
              <div className='flex items-center justify-between gap-2 flex-1 text-white'>
                <p>{selectedUser?.fullName || ""}</p>
              </div>
            </div>
          </div>
          <Messages />
          <SendInput />
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center h-full p-5'>
          <h1 className='text-4xl text-left text-white font-bold pt-2'> Hi, {authUser?.fullName || ""}</h1>
          <h1 className='text-3xl text-white'>Let's start conversation</h1>
        </div>
      )}
    </>
  );
}

export default MessageContainer;
