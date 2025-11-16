import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

 // moved this up and exported so I can use it in views

export const useAuth = () => {
    const context = useContext(AuthContext)
    return context
}

export const API_URL = 'http://127.0.0.1:5000';



// Example: saving a MealDB recipe when fetched

export const AuthProvider = ({ children }) => {
    const [mechanic, setMechanic] = useState(localStorage.getItem('mechanic') ? JSON.parse(localStorage.getItem('mechanic')) : null)
    const [token, setToken] = useState(localStorage.getItem('token') || 'null')


    const login = async (email, password) => {
        const response = await fetch(API_URL + '/mechanics/login', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'   
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        })

        if (!response.ok) {
            console.error("Login failed")
            return false;
            
        }

        const data = await response.json();
        setMechanic(data.mechanic);
        setToken(data.token);
        localStorage.setItem('mechanic', JSON.stringify(data.mechanic));
        localStorage.setItem('token', data.token);
        return true
    };

    const logout = () => {
    setMechanic(null);
    setToken(null);
    localStorage.removeItem('mechanic');
    localStorage.removeItem('token');
    };

    const value = {
        token,
        mechanic,
        login,
        logout
    }



    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};