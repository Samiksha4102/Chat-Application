import { useEffect } from 'react'
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setOtherUsers } from '../redux/userSlice';

const useGetOtherUsers = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchOtherUsers = async () => {
            try {
                axios.defaults.withCredentials = true; // Ensure cookies are sent with requests
                const response = await axios.get(`http://localhost:8000/api/v1/user/`); // Adjust the endpoint as needed
                dispatch(setOtherUsers(response.data.otherUsers));

            } catch (error) {
                console.error('There was a problem with the fetch operation:', error);
            }
        }
        fetchOtherUsers();
    }, [dispatch]);
}

export default useGetOtherUsers