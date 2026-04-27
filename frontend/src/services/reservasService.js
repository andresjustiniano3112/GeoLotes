import api from '../config/api';

export const crearReserva = async (data) => {
    const response = await api.post('/reservas', data);
    return response.data;
};

export const pagarReserva = async (id) => {
    const response = await api.post(`/reservas/${id}/pagar`);
    return response.data;
};
