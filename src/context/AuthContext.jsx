
// Name: Abdul Haseeb
// Registration Number: 2500613

import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("portalUser", null);
  const [registeredUsers, setRegisteredUsers] = useLocalStorage(
    "registeredUsers",
    []
  );

  const defaultUsers = [
    {
      username: "admin",
      password: "admin123",
      role: "admin",
    },
    {
      username: "student1",
      password: "student123",
      role: "student",
    },
    {
      username: "student2",
      password: "student123",
      role: "student",
    },
  ];

  const login = (username, password) => {
    const allUsers = [...defaultUsers, ...registeredUsers];

    const foundUser = allUsers.find(
      (item) =>
        item.username === username.trim() &&
        item.password === password
    );

    if (!foundUser) {
      return false;
    }

    setUser({
      username: foundUser.username,
      role: foundUser.role,
    });

    return true;
  };

  const signup = (username, password) => {
    const allUsers = [...defaultUsers, ...registeredUsers];

    const alreadyExists = allUsers.some(
      (item) =>
        item.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (alreadyExists) {
      return false;
    }

    const newUser = {
      username: username.trim(),
      password,
      role: "student",
    };

    setRegisteredUsers((previousUsers) => [
      ...previousUsers,
      newUser,
    ]);

    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
