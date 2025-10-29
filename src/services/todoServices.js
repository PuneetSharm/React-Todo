import { axiosApi } from "../axios/axiosInstance";

export const getAllTodos = async () => {
  try {
    const response = await axiosApi.get("/todos");
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch todos");
  }
};

export const addTodo = async (todo) => {
  try {
    const response = await axiosApi.post("/todos", todo);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to add todo");
  }
};

export const updateTodo = async (id, updatedTodo) => {
  try {
    const response = await axiosApi.put(`/todos/${id}`, updatedTodo);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update todo");
  }
};

export const deleteTodo = async (id) => {
  try {
    const response = await axiosApi.delete(`/todos/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete todo");
  }
};
