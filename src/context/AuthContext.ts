import { createContext, useContext } from 'react';

export interface AuthContextType {
    token: string | null;
    login: (newToken: string) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
    token: null,
    login: () => {},
    logout: () => {},
});

// This exports the hook that LoginPage needs to use
export const useAuth = () => {
    return useContext(AuthContext);
};