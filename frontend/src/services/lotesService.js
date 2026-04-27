import api from '../config/api';

export const obtenerLotes = async () => {
    const response = await api.get('/lotes');
    return response.data;
};

export const obtenerLotePorId = async (id) => {
    const response = await api.get(`/lotes/${id}`);
    return response.data;
};

export const obtenerMisLotes = async () => {
    const response = await api.get('/lotes/dashboard/mis-lotes');
    return response.data;
};

export const obtenerEstadisticasLotes = async () => {
    const response = await api.get('/lotes/dashboard/estadisticas');
    return response.data;
};

export const crearLote = async (data) => {
    const response = await api.post('/lotes', data);
    return response.data;
};

export const actualizarLote = async (id, data) => {
    const response = await api.put(`/lotes/${id}`, data);
    return response.data;
};

export const eliminarLotePorId = async (id) => {
    const response = await api.delete(`/lotes/${id}`);
    return response.data;
};
