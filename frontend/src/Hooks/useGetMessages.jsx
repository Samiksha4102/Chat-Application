import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setMessages } from "../redux/messageSlice";

const useGetMessages = (selectedUserId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!selectedUserId) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/v1/message/${selectedUserId}`,
          { withCredentials: true }
        );
        dispatch(setMessages(res.data || []));
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();
  }, [selectedUserId, dispatch]);
};

export default useGetMessages;
