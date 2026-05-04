import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  signInWithPopup,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';

import storage from '../utils/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const token = storage.getToken();
    const savedUser = storage.getUser();
    
    if (token && savedUser) {
      setUser(savedUser);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      // Still support Firebase for social logins if needed
      if (firebaseUser && !user) {
        const idToken = await firebaseUser.getIdToken();
        try {
          const response = await api.post('/auth/sync-profile', { idToken });
          const syncUser = response.data.user;
          setUser(syncUser);
          storage.setUser(syncUser);
          storage.setToken(idToken);
          api.defaults.headers.common['Authorization'] = `Bearer ${idToken}`;
        } catch (err) {
          console.error("Profile sync failed", err);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, token } = response.data;
      
      setUser(user);
      storage.setToken(token);
      storage.setUser(user);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      return user;
    } catch (err) {
      if (err.response?.status === 403 && err.response?.data?.unverified) {
        throw { unverified: true, email, devCode: err.response?.data?.devCode };
      }
      throw err;
    }
  };

  const register = async (name, email, password, role) => {
    const response = await api.post('/auth/register', { name, email, password, role });
    const { user, token } = response.data;

    setUser(user);
    storage.setToken(token);
    storage.setUser(user);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    return user;
  };

  const verifyEmail = async (email, code) => {
    const response = await api.post('/auth/verify-email', { email, code });
    const { user, token } = response.data;

    setUser(user);
    storage.setToken(token);
    storage.setUser(user);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    return user;
  };

  const googleLogin = async (role = 'CONSUMER') => {
    const result = await signInWithPopup(auth, googleProvider);
    const idToken = await result.user.getIdToken();
    const response = await api.post('/auth/sync-profile', { idToken, role, name: result.user.displayName });
    
    const { user } = response.data;
    setUser(user);
    storage.setToken(idToken);
    storage.setUser(user);
    api.defaults.headers.common['Authorization'] = `Bearer ${idToken}`;
    
    return user;
  };

  const forgotPassword = async (email) => {
    await api.post('/auth/forgot-password', { email });
  };

  const resetPassword = async (token, newPassword) => {
    await api.post('/auth/reset-password', { token, newPassword });
  };

  const logout = () => {
    setUser(null);
    storage.clearAuth();
    localStorage.removeItem('farm-cart'); // Still need to clear cart, maybe add to storage util later
    delete api.defaults.headers.common['Authorization'];
    return signOut(auth);
  };


  const updateAuthUser = (updatedUser) => {
    setUser((prev) => {
      const newUser = { ...prev, ...updatedUser };
      storage.setUser(newUser);
      return newUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, verifyEmail, googleLogin, forgotPassword, resetPassword, logout, updateAuthUser, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
