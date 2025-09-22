// src/pages/MessagesPage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import messageService from '../services/messageService';
import toast from 'react-hot-toast';

const MessagesPage = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await messageService.getConversations();
        setConversations(response.data);
      } catch (error) {
        toast.error('Could not fetch your conversations.');
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
  }, []);

  if (loading) {
    return <div className="text-center p-10">Loading conversations...</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">My Messages</h1>
      <div className="bg-white rounded-lg shadow-xl">
        {conversations.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {conversations.map(convo => (
              <li key={convo.userId}>
                <Link to={`/messages/${convo.userId}`} className="block p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-semibold text-indigo-600">{convo.username}</p>
                    <p className="text-sm text-gray-500">{new Date(convo.lastMessageTimestamp).toLocaleString()}</p>
                  </div>
                  <p className="mt-2 text-gray-700 truncate">{convo.lastMessage}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-10 text-center text-gray-500">You have no messages yet.</p>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;
