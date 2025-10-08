export interface UserType {
    email: string;
    role: string;
    name: string;
}
export interface UserContextType {
    user: UserType | null;
    // eslint-disable-next-line no-unused-vars
    login: (token: string) => void;
    logout: () => void;
}

export interface JwtClaims {
    sub: string;
    role: string;
    name: string;
    lastName: string;
}
