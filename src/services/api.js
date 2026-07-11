import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Get all posts
export const getAllPosts = async () => {
  const response = await api.get('/posts');
  return response.data;
};

// Get single post
export const getPostById = async (id) => {
  const response = await api.get(`/posts/${id}`);
  return response.data;
};

// Get comments for a post
export const getCommentsByPostId = async (postId) => {
  const response = await api.get(`/posts/${postId}/comments`);
  return response.data;
};

// Get all users
export const getAllUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

// Get user by id
export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// Get albums (used as categories)
export const getAllAlbums = async () => {
  const response = await api.get('/albums');
  return response.data.slice(0, 10);
};

// Get photos (used as thumbnails)
export const getPhotosByAlbumId = async (albumId) => {
  const response = await api.get(`/albums/${albumId}/photos`);
  return response.data;
};

// Get todos (used as tags)
export const getAllTodos = async () => {
  const response = await api.get('/todos');
  return response.data.slice(0, 30);
};

export default api;