import React, { useState } from "react";
import img1 from "../assets/Images/img1.jpg";
import img2 from "../assets/Images/img2.jpg";
import img3 from "../assets/Images/img3.jpg";
import img4 from "../assets/Images/img4.jpg";

const PortfolioPage = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [modalImg, setModalImg] = useState(null);

  const categories = ["All", "Nature", "People", "Still Life", "Street"];

  // Image data
  const images = [
    { id: 1, category: "Nature", url: img1, title: "Master Piece 1" },
    { id: 2, category: "People", url: img2, title: "Master Piece 2" },
    { id: 3, category: "Still Life", url: img3, title: "Master Piece 3" },
    { id: 4, category: "Street", url: img4, title: "Master Piece 4" },
    { id: 5, category: "Street", url: img4, title: "Master Piece 4" },
    { id: 6, category: "Street", url: img4, title: "Master Piece 4" }
  ];

  const filteredImages =
    activeTab === "All"
      ? images
      : images.filter((img) => img.category === activeTab);

  return (
    <div className="p-4">

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold">PORTFOLIO</h1>
        <p className="text-gray-500 mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        </p>
        <span className="inline-block w-10 h-1 bg-pink-500 mt-2 rounded"></span>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap text-2xl font-bold">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-3 py-1 border-b-2 ${
              activeTab === cat
                ? "border-pink-500 text-pink-600 font-semibold"
                : "border-transparent text-pink-600 hover:text-black"
            }`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="flex flex-wrap gap-12 justify-center">
        {filteredImages.map((img) => (
          <div key={img.id} className="relative w-96 h-96 group overflow-hidden rounded shadow-lg">
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onClick={() => setModalImg(img)}
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-center items-center text-white">
              <div className="flex gap-2 mb-2">
                <button onClick={() => setModalImg(img)}>
                  <i className="fa fa-link text-xl"></i>
                </button>
                <button onClick={() => setModalImg(img)}>
                  <i className="fa fa-search text-xl"></i>
                </button>
              </div>
              <div className="text-center">
                <h6 className="font-semibold">{img.title}</h6>
                <p className="text-sm">{img.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalImg && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-white p-4 rounded-lg max-w-lg w-full relative">
            <button
              className="absolute top-2 right-2 text-black text-xl font-bold"
              onClick={() => setModalImg(null)}
            >
              &times;
            </button>
            <img src={modalImg.url} alt={modalImg.title} className="w-full h-auto rounded" />
            <h3 className="mt-4 text-black font-semibold text-center">{modalImg.title}</h3>
            <p className="text-center text-gray-600">{modalImg.category}</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default PortfolioPage;
