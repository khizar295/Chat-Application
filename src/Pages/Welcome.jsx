import React from "react";

export default function WelcomePrompt({ contactName, onContinue }) {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
        <h2 className="text-xl font-bold mb-4 text-blue-600">
          Welcome to Chat Room
        </h2>
        <p className="text-gray-600 mb-6">
          Here your conversation with <strong>{contactName}</strong> is private
          to the YOU and <strong>{contactName}</strong> only.
        </p>
        <button
          onClick={onContinue}
          className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
