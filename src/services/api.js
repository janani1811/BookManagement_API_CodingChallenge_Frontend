import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:9006',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export const login = (data) => API.post('/auth/login', data);
export const addBook = (data) => API.post('/books/add', data);
export const getAllBooks = () => API.get('/books/all');
export const getBook = (isbn) => API.get(`/books/search/${isbn}`);
export const updateBook = (isbn, data) => API.put(`/books/update/${isbn}`, data);
export const deleteBook = (isbn) => API.delete(`/books/delete/${isbn}`);

export default API;