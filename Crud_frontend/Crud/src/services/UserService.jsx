import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

export const getUsers = () => axios.get(`${BASE_URL}/get`);
export const addUser = (user) => axios.post(`${BASE_URL}/add`, user);
export const updateUser = (id, user) => axios.put(`${BASE_URL}/update/${id}`, user);
export const deleteUser = (id) => axios.delete(`${BASE_URL}/delete/${id}`);