import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const AdminGallery = () => {
  const [gallery, setGallery] = useState([]);
  const [file, setFile] = useState(null);
  const [about, setAbout] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/gallery`);
      setGallery(res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch gallery images');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(selectedFile.type)) {
        toast.error('Please select a valid image file (JPEG, PNG, GIF, WebP)');
        event.target.value = ''; // Clear the file input
        return;
      }
      
      // Validate file size (5MB max)
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        event.target.value = '';
        return;
      }
      
      setFile(selectedFile);
    }
  };

  const handleAboutChange = (event) => {
    setAbout(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      toast.error('Please select an image file');
      return;
    }

    if (!about.trim()) {
      toast.error('Please enter a description');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('about', about);

      const response = await axios.post(`${baseUrl}/gallery`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success(response.data.message);
      setGallery([...gallery, response.data]);
      
      // Reset form
      setFile(null);
      setAbout('');
      document.getElementById('image').value = ''; // Clear file input
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this image?')) {
      return;
    }

    try {
      const response = await axios.delete(`${baseUrl}/gallery/${id}`);
      setGallery(gallery.filter(item => item.id !== id));
      toast.success(response.data.message);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to delete image');
    }
  };

  const shortenAboutText = (text, maxLength) => {
    if (!text) return 'No description';
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + '...';
    }
    return text;
  };

  const resetForm = () => {
    setFile(null);
    setAbout('');
    document.getElementById('image').value = '';
  };

  return (
    <div className="container-fluid">
      <ToastContainer position="top-center" />
      <div className="row">
        <div className="col-lg-4 col-md-12">
          <form onSubmit={handleSubmit} id="manage-gallery">
            <div className="card">
              <div className="card-header">
                Upload New Image
              </div>
              <div className="card-body">
                <div className="form-group">
                  <label htmlFor="image" className="control-label">Image</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    id="image" 
                    name="image" 
                    onChange={handleFileChange}
                    accept="image/jpeg, image/jpg, image/png, image/gif, image/webp"
                    required
                  />
                  <small className="text-muted">Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)</small>
                </div>
                <div className="form-group">
                  <label htmlFor="about" className="control-label">Description</label>
                  <textarea 
                    className="form-control" 
                    id="about" 
                    name='about' 
                    value={about} 
                    onChange={handleAboutChange}
                    placeholder="Enter image description..."
                    rows="3"
                    required
                  ></textarea>
                </div>
              </div>
              <div className="card-footer">
                <div className="row">
                  <div className="col-md-6">
                    <button 
                      type="submit" 
                      className="btn btn-sm btn-primary btn-block"
                      disabled={uploading}
                    >
                      {uploading ? 'Uploading...' : 'Save'}
                    </button>
                  </div>
                  <div className="col-md-6">
                    <button 
                      type="button" 
                      className="btn btn-sm btn-secondary btn-block"
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
        <div className="col-lg-8 col-md-12">
          <div className="card">
            <div className="card-header">
              <b>Gallery List ({gallery.length})</b>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">Loading gallery...</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-bordered table-hover">
                    <thead>
                      <tr>
                        <th className="text-center">#</th>
                        <th className="text-center">Image</th>
                        <th className="text-center">Description</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gallery.length > 0 ? (
                        gallery.map((g, index) => (
                          <tr key={g.id || index}>
                            <td className="text-center" style={{ verticalAlign: "middle" }}>
                              {index + 1}
                            </td>
                            <td className="text-center" style={{ verticalAlign: "middle" }}>
                              <img 
                                src={`${baseUrl}/${g.image_path}`} 
                                className="gimg" 
                                alt="Gallery" 
                                style={{ 
                                  maxWidth: '100px', 
                                  maxHeight: '80px', 
                                  objectFit: 'cover' 
                                }}
                              />
                            </td>
                            <td style={{ verticalAlign: "middle" }}>
                              {shortenAboutText(g.about, 50)}
                            </td>
                            <td style={{ verticalAlign: "middle" }} className="text-center">
                              <button 
                                onClick={() => handleDelete(g.id)} 
                                className="btn btn-sm btn-danger"
                                type="button"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-4">
                            No images in gallery
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminGallery;