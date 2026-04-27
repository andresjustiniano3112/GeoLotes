import api from '../config/api';

export const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
};

export const registrarEmpresa = async (data) => {
    const response = await api.post('/auth/registro', data);
    return response.data;
};
