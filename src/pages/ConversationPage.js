// src/pages/ConversationPage.js
import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams } from 'react-router-dom';
import messageService from '../services/messageService';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ConversationPage = () => {
  const { user: currentUser } = useContext(AuthContext);
  const { userId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [otherUsername, setOtherUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await messageService.getConversationWithUser(userId);
        setMessages(response.data);
        if (response.data.length > 0) {
          const firstMessage = response.data[0];
          setOtherUsername(
            firstMessage.senderId.toString() === userId ? firstMessage.senderUsername : firstMessage.recipientUsername
          );
        }
      } catch (error) {
        toast.error('Could not fetch messages.');
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, [userId]);

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const response = await messageService.sendMessage(userId, newMessage);
      setMessages([...messages, response.data]);
      setNewMessage('');
    } catch (error) {
      toast.error('Failed to send message.');
    }
  };
  
  if (loading) return <div className="text-center p-10">Loading conversation...</div>;

  return (
    <div className="container mx-auto p-4 md:p-8 flex flex-col h-[calc(100vh-120px)]">
      <h1 className="text-3xl font-bold text-gray-800 mb-4 border-b pb-4">
        Conversation with {otherUsername || 'User'}
      </h1>
      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-100 rounded-lg">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.senderId === currentUser.id ? 'bg-indigo-500 text-white' : 'bg-white text-gray-800 shadow-md'}`}>
              <p>{msg.content}</p>
              <p className={`text-xs mt-1 ${msg.senderId === currentUser.id ? 'text-indigo-200' : 'text-gray-400'}`}>
                {new Date(msg.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="mt-4 flex">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow p-3 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-r-md hover:bg-indigo-700">
          Send
        </button>
      </form>
    </div>
  );
};

export default ConversationPage;
