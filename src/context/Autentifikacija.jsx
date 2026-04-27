import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AutentifikacijaProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const sacuvaniKorisnik = JSON.parse(localStorage.getItem('user'));
        if (sacuvaniKorisnik) {
            setUser(sacuvaniKorisnik);
        }
        setLoading(false);
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};