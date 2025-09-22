// src/services/messageService.js
import api from './api';

const getConversations = () => {
  return api.get('/messages/conversations');
};

const getConversationWithUser = (userId) => {
  return api.get(`/messages/conversation/${userId}`);
};

const sendMessage = (recipientId, content) => {
  return api.post('/messages/send', { recipientId, content });
};

const messageService = {
  getConversations,
  getConversationWithUser,
  sendMessage,
};

export default messageService;
