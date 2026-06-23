import React, { useState } from "react";

const images = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
  "/images/image5.jpg",
  "/images/image7.jpg",
  "/images/image6.jpg",
  "/images/image8.jpg",
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white" id="gallery">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-4 text-slate-900">
          Our <span className="text-eyeTeal-900">Clinic Gallery</span>
        </h2>
        <p className="text-lg text-slate-600 font-medium text-center mb-12 max-w-2xl mx-auto">
          A glimpse into our state-of-the-art diagnostic facility and patient-centric clinic environment
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((src, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                {/* <h3 className="text-white text-xl font-semibold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  Image {index + 1}
                </h3> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <button 
              className="absolute -top-12 right-0 text-white text-3xl hover:text-indigo-300 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              &times;
            </button>
            <img 
              src={selectedImage} 
              alt="Enlarged view" 
              className="max-h-[90vh] w-full object-contain animate-scaleIn"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;