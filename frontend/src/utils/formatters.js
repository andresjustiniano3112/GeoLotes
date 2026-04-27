export const formatMoney = (value) => {
    const numberValue = Number(value || 0);
    return `$${numberValue.toLocaleString()}`;
};

export const formatArea = (value) => `${value} m²`;

export const getApiError = (error, fallback) => error.response?.data?.error || fallback;
