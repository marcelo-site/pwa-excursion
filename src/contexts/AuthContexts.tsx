import {
  // getToken,
  siginRequest
} from "../utils/auth";
import { createContext, useEffect, useState } from "react";

// import { ExcursionType } from "../type/ExcursionType";

interface AuthContextsProps {
  children: React.ReactNode;
}

interface DataType {
  pathEnd: string;
  name: string;
  password: string;
}

interface UserType {
  name: string;
  token: string;
}

interface AuthContextType {
  hanldleUser: (data: DataType) => Promise<any>;
  autenticated: boolean;
  handleAutenticated: (data: boolean) => void;
  user: UserType | null;
  // excursionProfile: ExcursionType | null;
  // handleExcProfile: (data: ExcursionType) => void;
}

export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: AuthContextsProps) {
  const local = localStorage.getItem("user");
  const userLocal = local ? JSON.parse(local) : null;

  const [autenticated, setAutenticated] = useState(!!local);
  const [user, setUser] = useState<UserType | null>(userLocal);
  // const [
  //   // excursionProfile,
  //   setExcProfile] = useState<ExcursionType | null>(
  //   null
  // );

  // const handleExcProfile = (data: ExcursionType) => setExcProfile(data);

  useEffect(() => {
    if (local) {
      setUser(JSON.parse(local));
      setAutenticated(true);
    }
  }, [local]);

  const handleAutenticated = (data: boolean) => {
    setAutenticated(data);
    if (data === true) {
      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);
    } else {
      localStorage.removeItem("user");
      setUser(null);
    }
  };

  const hanldleUser = async ({ pathEnd, name, password }: DataType) => {
    const data = await siginRequest({ pathEnd, name, password });
    if (data) {
      const { token, name } = data;
      if (name && name) {
        localStorage.setItem("user", JSON.stringify(data));
        setUser(() => ({ token, name }));
        setAutenticated(true);
        return data;
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        hanldleUser,
        autenticated,
        handleAutenticated,
        user,
        // excursionProfile,
        // handleExcProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
