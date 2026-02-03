// Gallery.jsx
import axios from 'axios';
import { useEffect, useState } from 'react';

const Gallery = () => {
  const [gallery, setGallery] = useState([]);

  const fetchGallery = async () => {
    try {
      const response = await axios.get('/api/gallery'); // Changed from /api/auth/gallery
      setGallery(response.data);
    } catch (error) {
      console.error('Gallery fetch error:', error);
    }
  };

  const handleAddImage = async (formData) => {
    try {
      await axios.post('/api/gallery', formData, { // Changed from /api/auth/gallery
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      fetchGallery(); // Refresh the gallery
    } catch (error) {
      console.error('Add image error:', error);
    }
  };

  const handleDeleteImage = async (id) => {
    try {
      await axios.delete(`/api/gallery/${id}`); // Changed from /api/auth/gallery/${id}
      fetchGallery(); // Refresh the gallery
    } catch (error) {
      console.error('Delete image error:', error);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  return (
    <div>
      {/* Your gallery component JSX */}
    </div>
  );
};

export default Gallery;