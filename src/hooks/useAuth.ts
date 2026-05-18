import { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../utils/mockData';

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const storedUsers = localStorage.getItem('registeredUsers');
    if (storedUsers) {
      return JSON.parse(storedUsers);
    }
    // Seed initial users including the required admin
    const initialUsers: User[] = [
      ...mockUsers,
      {
        id: 'admin-blume',
        name: 'Admin Blume',
        email: 'admin@blume.com',
        password: 'admin123',
        role: 'admin',
        rewardPoints: 0,
      }
    ];
    localStorage.setItem('registeredUsers', JSON.stringify(initialUsers));
    return initialUsers;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(users));
  }, [users]);

  const login = (email: string, password: string): boolean => {
    // For mock users that don't have a password set yet, we allow any password to keep old demo working
    // but for newly registered users or admin@blume.com, we check password.
    const user = users.find(u => u.email === email);
    if (user) {
      if (user.password && user.password !== password) {
        return false; // Wrong password
      }
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const signup = (name: string, email: string, password: string, role: UserRole): boolean => {
    if (users.find(u => u.email === email)) {
      return false; // User already exists
    }

    const newUser: User = {
      id: `${role}-${Date.now()}`,
      name,
      email,
      password,
      role,
      rewardPoints: 0,
    };
    
    setUsers(prev => [...prev, newUser]);
    return true;
  };

  return {
    currentUser,
    login,
    logout,
    signup,
    isAuthenticated: !!currentUser,
  };
}
