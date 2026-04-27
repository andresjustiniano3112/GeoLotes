import { useEffect, useState } from 'react';

const STORAGE_TOKEN_KEY = 'token';
const STORAGE_USER_KEY = 'usuario';

export function useAuth() {
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem(STORAGE_TOKEN_KEY);
        const usuarioGuardado = localStorage.getItem(STORAGE_USER_KEY);

        if (token && usuarioGuardado) {
            setUsuario(JSON.parse(usuarioGuardado));
        }
    }, []);

    const handleLogin = (userData, token) => {
        localStorage.setItem(STORAGE_TOKEN_KEY, token);
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(userData));
        setUsuario(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem(STORAGE_TOKEN_KEY);
        localStorage.removeItem(STORAGE_USER_KEY);
        setUsuario(null);
    };

    return {
        usuario,
        handleLogin,
        handleLogout,
    };
}
