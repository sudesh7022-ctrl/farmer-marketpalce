import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getProducts = async (params) => {
  const response = await api.get('/products', { params });
  return response.data;
};

export const getProduct = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getRecommendations = async (id) => {
  const response = await api.get(`/products/${id}/recommendations`);
  return response.data;
};



export const createProduct = async (productData) => {
  const response = await api.post('/products', productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

export const getMandiPrices = async (params) => {
  const response = await api.get('/mandi', { params });
  return response.data;
};

export const getMandiTrends = async (params) => {
  const response = await api.get('/mandi/trends', { params });
  return response.data;
};

export const getOrders = async () => {
  const response = await api.get('/orders/my-orders');
  return response.data;
};

export const getFavorites = async () => {
  const response = await api.get('/favorites');
  return response.data;
};

export const toggleFavorite = async (productId) => {
  const response = await api.post('/favorites/toggle', { productId });
  return response.data;
};

export const checkFavorite = async (productId) => {
  const response = await api.get(`/favorites/check/${productId}`);
  return response.data;
};

export const getPayments = async () => {
  const response = await api.get('/payments/my-history');
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};

export const updateProfile = async (profileData) => {
  const response = await api.put('/users/profile', profileData);
  return response.data;
};

export const createPaymentIntent = async (paymentData) => {
  const response = await api.post('/payments/create-intent', paymentData);
  return response.data;
};

export const getFarmerAnalytics = async () => {
  const response = await api.get('/analytics/farmer');
  return response.data;
};

export const getConsumerAnalytics = async () => {
  const response = await api.get('/analytics/consumer');
  return response.data;
};

export const getReviews = async (productId) => {
  const response = await api.get(`/reviews/${productId}`);
  return response.data;
};

export const createReview = async (reviewData) => {
  const response = await api.post('/reviews', reviewData);
  return response.data;
};

// Chat
export const getChatConversations = async () => {
  const response = await api.get('/chat/conversations');
  return response.data;
};

export const getChatMessages = async (conversationId) => {
  const response = await api.get(`/chat/messages/${conversationId}`);
  return response.data;
};

export const createOrGetConversation = async (participantId) => {
  const response = await api.post('/chat/conversation', { participantId });
  return response.data;
};

export default api;

