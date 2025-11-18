import axios from 'axios';

const API_URL = 'http://localhost:8080/api/students';

export const getAllStudents = () => axios.get(API_URL);
export const getStudent = (id) => axios.get(`${API_URL}/${id}`);
export const createStudent = (data) => axios.post(API_URL, data);
export const updateStudent = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${API_URL}/${id}`);
export const searchStudents = (query) => axios.get(`${API_URL}/search?q=${encodeURIComponent(query)}`);
