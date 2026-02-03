import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const AdminSettings = () => {
  const [system, setSystem] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [coverImage, setCoverImage] = useState(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/settings`);
      setSystem(res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch settings');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSystem(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        toast.error('Please select a valid image file (JPEG, PNG, GIF, WebP)');
        e.target.value = '';
        return;
      }
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        e.target.value = '';
        return;
      }
      
      setCoverImage(file);
      
      // Preview image
      const reader = new FileReader();
      reader.onload = (e) => {
        document.getElementById('cimg').src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setSaving(true);
      
      const formData = new FormData();
      
      // Append text fields
      formData.append('name', system.name || '');
      formData.append('email', system.email || '');
      formData.append('contact', system.contact || '');
      formData.append('about_content', system.about_content || '');
      
      // Append image if selected
      if (coverImage) {
        formData.append('cover_img', coverImage);
      }
      
      const response = await axios.put(`${baseUrl}/settings`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      toast.success(response.data.message || 'Settings updated successfully');
      
      // Update local state with new data if API returns updated settings
      if (response.data.settings) {
        setSystem(response.data.settings);
      }
      
      // Reset file input
      setCoverImage(null);
      
    } catch (error) {
      console.error('Error updating settings:', error);
      toast.error(error.response?.data?.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="card col-lg-12">
          <div className="card-body text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading settings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <ToastContainer position="top-center" />
      <div className="container-fluid">
        <div className="card col-lg-12">
          <div className="card-header">
            <h5 className="card-title mb-0">System Settings</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} id="manage-settings">
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group mb-3">
                    <label htmlFor="name" className="form-label">System Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="name" 
                      name="name" 
                      value={system.name || ''} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  
                  <div className="form-group mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      id="email" 
                      name="email" 
                      value={system.email || ''} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  
                  <div className="form-group mb-3">
                    <label htmlFor="contact" className="form-label">Contact</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="contact" 
                      name="contact" 
                      value={system.contact || ''} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="form-group mb-3">
                    <label htmlFor="cover_img" className="form-label">Cover Image</label>
                    <input 
                      type="file" 
                      className="form-control" 
                      id="cover_img" 
                      name="cover_img" 
                      onChange={handleFileChange}
                      accept="image/jpeg, image/jpg, image/png, image/gif, image/webp"
                    />
                    <small className="text-muted">Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)</small>
                  </div>
                  
                  <div className="form-group mb-3 text-center">
                    {system.cover_img && (
                      <>
                        <label className="form-label d-block">Current Cover Image</label>
                        <img 
                          src={`${baseUrl}/${system.cover_img}`} 
                          alt="Cover" 
                          id="cimg" 
                          className="img-fluid rounded"
                          style={{ maxHeight: '200px', maxWidth: '100%' }}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="form-group mb-3">
                <label htmlFor="about_content" className="form-label">About Content</label>
                <textarea 
                  name="about_content" 
                  className="form-control" 
                  rows="6"
                  value={system.about_content || ''} 
                  onChange={handleChange}
                  placeholder="Enter about content here..."
                ></textarea>
              </div>
              
              <div className="text-center">
                <button 
                  type='submit' 
                  className="btn btn-primary btn-lg"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Saving...
                    </>
                  ) : (
                    'Save Settings'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSettings;