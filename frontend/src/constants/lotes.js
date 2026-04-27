export const ESTADOS_LOTE = {
    DISPONIBLE: 'disponible',
    RESERVADO: 'reservado',
    VENDIDO: 'vendido',
};

export const ESTADO_LOTE_CONFIG = {
    [ESTADOS_LOTE.DISPONIBLE]: {
        label: 'Disponible',
        color: '#10B981',
    },
    [ESTADOS_LOTE.RESERVADO]: {
        label: 'Reservado',
        color: '#F59E0B',
    },
    [ESTADOS_LOTE.VENDIDO]: {
        label: 'Vendido',
        color: '#EF4444',
    },
};

export const DEFAULT_ESTADO_LOTE = {
    label: 'Sin estado',
    color: '#3B82F6',
};

export const MAPA_DEFAULT_CENTER = [-0.22, -78.50];
export const MAPA_DEFAULT_ZOOM = 13;
