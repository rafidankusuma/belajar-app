import axios from "axios";

await axios.get('http://localhost:8000/sanctum/csrf-cookie', { withCredentials: true });

axios.defaults.withCredentials = true;
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  withCredentials: true,
});

export default api;