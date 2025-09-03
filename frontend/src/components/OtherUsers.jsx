import React from 'react'
import OtherUser from './OtherUser'
import useGetOtherUsers from '../Hooks/useGetOtherUsers';
import { useSelector } from 'react-redux';

const OtherUsers = () => {

    useGetOtherUsers();

    const { otherUsers } = useSelector((store) => store.user);
    console.log("Fetched Other Users:", otherUsers);

    if (!Array.isArray(otherUsers) || otherUsers.length === 0) {
        return <p className="text-center text-gray-400">No users found or data invalid.</p>;
    }

    return (
        <div className="overflow-auto">
            {
                otherUsers?.map((user) => {
                    return (
                        <OtherUser key={user._id} user={user} />
                    )
                })
            }

        </div>
    )

}


export default OtherUsers