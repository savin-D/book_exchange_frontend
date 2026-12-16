export const getApiBaseUrl = () => (
  process.env.REACT_APP_BACKEND_URL || 'https://bookexchange-backend-1-l37o.onrender.com'
).replace(/\/+$/, '');
