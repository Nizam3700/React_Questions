import React, { useState } from "react";

const ConditionalRender = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-indigo-600">
        Conditional Rendering Example
      </h2>

      {/* Conditional Rendering */}
      {isLoggedIn ? (
        <div className="bg-green-100 text-green-700 p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Welcome Back, User! 🎉</h3>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Please log in to continue 🔐</h3>
          <button
            onClick={() => setIsLoggedIn(true)}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default ConditionalRender;
