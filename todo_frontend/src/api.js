import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Rails API
  headers: { 'Content-Type': 'application/json' }
});


export const addTodo = async (todo) => {
  try {
    const response = await api.post('/todos', todo);
    return response.data;
  } catch (error) {
    console.error('Error adding todo:', error);
    throw error;
  }
};
export default api;