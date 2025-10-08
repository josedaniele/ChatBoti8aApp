import { createContext, useState, useEffect} from 'react';
import type { ReactNode} from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import type { UserType, UserContextType, JwtClaims } from '../../types/user';

interface UserProviderProps {
  children: ReactNode;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser) as UserType);
    }
  }, []);

  const parseJwt = (token: string): JwtClaims => {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return JSON.parse(jsonPayload);
  };

  const login = (token: string): void => {
    const userClaims = parseJwt(token);
    const fullName = `${userClaims.name} ${userClaims.lastName}`;
    const userData: UserType = { email: userClaims.sub, role: userClaims.role, name: fullName };
    setUser(userData);
    Cookies.set('token', token, { expires: 7 });
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = (): void => {
    setUser(null);
    Cookies.remove('token');
    localStorage.removeItem('user');
    navigate('/');
  };

return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
export { UserProvider };