import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import WelcomePrompt from "../Pages/Welcome";
import { FiSend } from "react-icons/fi";
import { FaPaperclip, FaMicrophone, FaSmile, FaUserPlus } from "react-icons/fa";

export default function ChatRoom() {
  const { contactId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const contact = location.state?.contact;

  const [showPrompt, setShowPrompt] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  if (!contact) {
    navigate("/");
    return null;
  }

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, sender: "You" }]);
      setInput("");
    }
  };

  const handleAttachment = (type) => {
    alert(`${type} feature coming soon!`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 chatroom-container">
      {showPrompt ? (
        <WelcomePrompt
          contactName={contact.name}
          onContinue={() => setShowPrompt(false)}
        />
      ) : (
        <>
          <div className="flex items-center justify-between bg-blue-500 text-white p-4 shadow">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate(-1)}
                className="bg-white text-blue-500 px-3 py-1 rounded-md"
              >
                ← Back
              </button>
              <h2 className="font-semibold">{contact.name}</h2>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-center text-gray-500 mt-10">No messages yet</p>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`my-2 flex ${
                    msg.sender === "You" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`px-4 py-2 rounded-xl max-w-xs ${
                      msg.sender === "You"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 bg-white border-t flex items-center chat-input-container">
            <button
              onClick={() => handleAttachment("Emoji")}
              className="text-gray-600 mr-2 hover:text-blue-500"
            >
              <FaSmile size={22} />
            </button>

            <button
              onClick={() => handleAttachment("Attachment (Media, Video, Document)")}
              className="text-gray-600 mr-2 hover:text-blue-500"
            >
              <FaPaperclip size={20} />
            </button>

            <button
              onClick={() => handleAttachment("Contact")}
              className="text-gray-600 mr-2 hover:text-blue-500"
            >
              <FaUserPlus size={20} />
            </button>

            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSend}
              className="ml-3 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 flex items-center justify-center"
            >
              <FiSend size={18} />
            </button>
            <button
              onClick={() => handleAttachment("Audio")}
              className="ml-2 text-gray-600 hover:text-blue-500"
            >
              <FaMicrophone size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
