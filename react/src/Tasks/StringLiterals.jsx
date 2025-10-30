import React, { useState } from "react";

const StringLiteralsExample = () => {
  const [isActive, setIsActive] = useState(false);
  const username = "Nizam";

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      {/* Example 1: String literal for dynamic text */}
      <h2 className="text-2xl font-bold mb-4 text-blue-600">
        {`Welcome, ${username}!`}
      </h2>

      {/* Example 2: String literal for conditional class name */}
      <button
        onClick={() => setIsActive(!isActive)}
        className={`px-4 py-2 rounded-lg text-white font-semibold transition ${
          isActive ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
        }`}
      >
        {isActive ? "Active ✅" : "Inactive ❌"}
      </button>

      {/* Example 3: Combining text dynamically */}
      <p className="mt-6 text-gray-700">
        {`The current status is: ${isActive ? "Enabled" : "Disabled"}`}
      </p>
    </div>
  );
};

export default StringLiteralsExample;
