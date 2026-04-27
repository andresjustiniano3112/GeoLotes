import { DEFAULT_ESTADO_LOTE, ESTADO_LOTE_CONFIG } from '../constants/lotes';

export const getEstadoLoteConfig = (estado) => ESTADO_LOTE_CONFIG[estado] || {
    ...DEFAULT_ESTADO_LOTE,
    label: estado || DEFAULT_ESTADO_LOTE.label,
};

export const getTamanoLote = (lote) => lote.tamano ?? lote.tamaño ?? lote['tamaÃ±o'] ?? 0;

export const filtrarLotes = (lotes, filtros) => {
    return lotes.filter((lote) => {
        const cumpleEstado = filtros.estado === 'todos' || lote.estado === filtros.estado;
        const cumplePrecioMin = !filtros.precioMin || lote.precio >= parseFloat(filtros.precioMin);
        const cumplePrecioMax = !filtros.precioMax || lote.precio <= parseFloat(filtros.precioMax);
        const cumpleTamano = !filtros.tamano || getTamanoLote(lote) >= parseFloat(filtros.tamano);

        return cumpleEstado && cumplePrecioMin && cumplePrecioMax && cumpleTamano;
    });
};

export const crearGeometriaDesdeCoordenadas = (latitude, longitude) => {
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    return {
        type: 'Polygon',
        coordinates: [[
            [lng, lat],
            [lng + 0.001, lat],
            [lng + 0.001, lat + 0.001],
            [lng, lat + 0.001],
            [lng, lat],
        ]],
    };
};
