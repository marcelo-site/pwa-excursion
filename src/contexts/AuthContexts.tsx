import { getToken, siginRequest } from "../utils/auth";
import { createContext, useEffect, useState } from "react";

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
  excursion_id: string;
  token: string;
}

interface AuthContextType {
  hanldleUser: (data: DataType) => Promise<any>;
  autenticated: boolean;
  handleAutenticated: (data: boolean) => void;
  user: UserType | null;
}

export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: AuthContextsProps) {
  const [autenticated, setAutenticated] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);

  const handleAutenticated = (data: boolean) => setAutenticated(data);

  // const createUser = () => console.log('oi')

  const hanldleUser = async ({ pathEnd, name, password }: DataType) => {
    const data = await siginRequest({ pathEnd, name, password });
    if (data) {
      const { token, excursion_id, name } = data;
      if (name && excursion_id && name) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            token,
            excursion_id,
            name,
          })
        );
      }
    }
  };

  useEffect(() => {
    const user = localStorage.getItem("token");
    if (user) {
      setUser(JSON.parse(user));
    }
  }, []);

  useEffect(() => {
    if (autenticated) {
      localStorage.removeItem("user");
      setUser(null);
    }
  }, [autenticated]);

  return (
    <AuthContext.Provider
      value={{ hanldleUser, autenticated, handleAutenticated, user }}
    >
      {children}
    </AuthContext.Provider>
  );
}
