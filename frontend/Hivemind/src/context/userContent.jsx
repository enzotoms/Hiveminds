import React, { createContext, useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // New state to track loading

    useEffect(() => {
        if (user) return; // If user is already set, skip fetching

        const accessToken = localStorage.getItem("token");
        if (!accessToken) {
            setLoading(false); // Set loading to false if no token
            return; 
        }

        const fetchUser = async () => {
            try {
                const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
                setUser(response.data);
            } catch (error) {
                console.error("User not authenticated", error);
                clearUser();
            } finally {
                setLoading(false); // Set loading to false after fetching
            }
        };

        fetchUser();
    }, []);


      const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem("token", userData.token); // Update token in localStorage
        setLoading(false); // Set loading to false after updating user
      };


      const clearUser = () => {
        setUser(null);
        localStorage.removeItem("token"); // Clear token from localStorage
      };

      return (
        <UserContext.Provider value={{ user, loading, updateUser, clearUser }}>
            {children}
        </UserContext.Provider>
      );

}


export default UserProvider;