import React from 'react';
import Message from './Message';
import { useSelector } from 'react-redux';
import useGetRealTimeMessage from '../Hooks/useGetRealTimeMessage';
import useGetMessages from '../Hooks/useGetMessages';

const Messages = () => {
  const { selectedUser } = useSelector(store => store.user);
  const { messages } = useSelector(store => store.message);

  useGetRealTimeMessage();
  useGetMessages(selectedUser?._id);

  return (
    <div className='flex-1 overflow-auto px-4'>
      {messages?.map((msg) => <Message key={msg._id} message={msg} />)}
    </div>
  );
};

export default Messages;
