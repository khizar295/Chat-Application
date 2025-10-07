import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const { username } = location.state || { username: "Guest" };

  const contacts = [
    { id: 1, name: "Alice", date: "10:30 AM" },
    { id: 2, name: "Bob", date: "Yesterday" },
    { id: 3, name: "Charlie", date: "Monday" },
    { id: 4, name: "David", date: "12/09/2025" },
    { id: 5, name: "Eve", date: "11/09/2025" },
    { id: 6, name: "Frank", date: "08/09/2025" },
    { id: 7, name: "Grace", date: "01/09/2025" },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="home-container bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4">
          Chats <br /> <span className="text-blue-500">{username}</span>
        </h1>

        <input
          type="text"
          placeholder="Search..."
          className="w-full border rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div>
          {contacts.map((contact, index) => (
            <div
              key={contact.id}
              onClick={() => navigate(`/chat/${contact.id}`, { state: { contact } })}
              className="cursor-pointer hover:bg-gray-100 transition rounded-lg"
            >
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center">
                  <img
                    src={`https://via.placeholder.com/40`}
                    alt={contact.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <span className="font-medium text-gray-800">
                    {contact.name}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{contact.date}</span>
              </div>
              {index !== contacts.length - 1 && <hr className="border-gray-200" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
