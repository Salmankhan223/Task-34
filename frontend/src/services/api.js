
import axios from "axios";

const API = axios.create({
baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

// Create User
export const createUser = (userData) => {
  return API.post("/users", userData);
};

// Get All Users
export const getUsers = () => {
  return API.get("/users");
};

// Create Post
export const createPost = (postData) => {
  return API.post("/posts", postData);
};

// Get All Posts
export const getPosts = () => {
  return API.get("/posts");
};
