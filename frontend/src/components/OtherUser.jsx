import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice';

const OtherUser = ({ user }) => {
    const dispatch = useDispatch();
    const { selectedUser, onlineUsers } = useSelector(store => store.user);

    // ✅ make onlineUsers null-safe
    const isOnline = onlineUsers?.includes(user?._id) || false;

    const selectedUserHandler = () => {
        dispatch(setSelectedUser(user));
    };

    return (
        <>
            <div
                onClick={selectedUserHandler}
                className={`${
                    selectedUser?._id === user?._id ? 'bg-zinc-200' : ''
                } flex gap-2 items-center text-white hover:bg-zinc-200 hover:text-zinc-900 p-2 rounded-lg cursor-pointer`}
            >
                <div className={`avatar ${isOnline ? 'online' : ''}`}>
                    <div className='w-12 rounded-full'>
                        <img
                            src={user?.profilePhoto || "https://avatar.iran.liara.run/public"}
                            alt="userProfile"
                        />
                    </div>
                </div>
                <div className='flex flex-col flex-1'>
                    <div className='flex items-center justify-between gap-2 flex-1'>
                        <p>{user?.fullName || "Unknown"}</p>
                    </div>
                </div>
            </div>
            <div className='divider my-3'></div>
        </>
    );
};

export default OtherUser;
