import { createContext } from "react";
import useLocalStorage from '../hooks/useLocalStorage'
import axios from "axios";

export const AuthContext = createContext()


export default function AuthContextProvider({ children }) {
    const [authUserInfo, setAuthUserInfo] = useLocalStorage("code2work_s11d2", null);
    const isLoggedIn = Boolean(authUserInfo);

    const login = (Formdata) => {
        return axios.post("https://nextgen-project.onrender.com/api/s11d2/login", Formdata)
            .then((res) => {
                setAuthUserInfo(res.data);
                return res.data;
            })
            .catch((error) => {
                console.log(error)
            });
    };

    const logout = () => setAuthUserInfo(null)

    return (
        <AuthContext.Provider value={{ authUserInfo, isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

