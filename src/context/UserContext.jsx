import { createContext, useState, useCallback } from 'react';
import { userService } from '../services/userService';

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await userService.getProfile();
      setProfile(data);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch profile';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    try {
      setError(null);
      const { data } = await userService.updateProfile(profileData);
      setProfile(data);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update profile';
      setError(message);
      throw new Error(message);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <UserContext.Provider value={{ profile, loading, error, fetchProfile, updateProfile, clearError }}>
      {children}
    </UserContext.Provider>
  );
}
