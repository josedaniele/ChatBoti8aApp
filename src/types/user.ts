import type { ReactNode } from "react";

export interface UserType {
    email: string;
    role: string;
    name: string;
}
export interface UserContextType {
    user: UserType | null;
    login: (token: string) => void;
    logout: () => void;
}

export interface JwtClaims {
    sub: string;
    role: string;
    name: string;
    lastName: string;
}
export interface UserProviderProps {
  children: ReactNode;
}