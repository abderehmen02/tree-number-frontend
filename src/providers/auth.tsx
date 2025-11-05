import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "../store/auth";
import { useEffect } from "react";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { setToken } = useAuth();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setToken(token);
  }, []);
  return <>{children}</>;
};
