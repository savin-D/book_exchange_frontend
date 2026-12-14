import axios from 'axios';
import { getApiBaseUrl } from './backendUrl';

const api = axios.create({
  baseURL: getApiBaseUrl(),
});

export default api;
