import React from "react";

function Home() {
  return (
    <div className="text-center p-10">
      <h2 className="text-4xl font-bold text-purple-700">
        Healthy Food for Happy Pets 🐶🐱
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Give your pets the nutrition they deserve. Shop our premium pet food and
        supplies today!
      </p>
      <button className="mt-6 bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-500">
        Shop Now
      </button>
    </div>
  );
}

export default Home;
