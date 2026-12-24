import { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext({
  token: "",
  isAuthenticated: false,
  authenticate: (token) => {},
  logout: () => {},
});

export default function AuthContextProvider({ children }) {
  const [autToken, setAutToken] = useState();

  function authenticate(token) {
    setAutToken(token);
    AsyncStorage.setItem("token", token);
  }

  function logout() {
    setAutToken(null);
    AsyncStorage.removeItem("token");
  }

  const value = {
    token: autToken,
    isAuthenticated: !!autToken, //=>convert boolean
    authenticate: authenticate,
    logout: logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
