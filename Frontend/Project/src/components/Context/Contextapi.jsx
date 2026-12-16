import { createContext, useContext, useState } from "react";

export let courseContext = createContext();

const Contextapi = ({ children }) => {
  let [token, setUserToken] = useState(() =>
    localStorage.getItem("user_token"),
  );
  let [role, setRole] = useState(() => localStorage.getItem("role"));

  let login = (token, role) => {
    setUserToken(token);
    setRole(role);
    localStorage.setItem("user_token", token);
    localStorage.setItem("role", role);
  };

  let logout = () => {
    setUserToken(null);
    setRole(null);
    localStorage.removeItem("user_token");
    localStorage.removeItem("role");
  };

  return (
    <courseContext.Provider value={{ token, login, logout, role }}>
      {children}
    </courseContext.Provider>
  );
};

export default Contextapi;

export let useAuth = () => {
  return useContext(courseContext);
};
