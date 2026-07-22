import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bikeModel: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setIsSubmitted(true);
      setErrors({});
      // For this demo, we'll log the form data
      console.log('Form submission data:', formData);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      bikeModel: '',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <div className="contact-form-container">
      <h3 className="card-title" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
        Send Us a Message
      </h3>
      
      {isSubmitted ? (
        <div>
          <div className="form-success-msg">
            <h4>Thank You!</h4>
            <p>Your message has been sent. Joe or one of the mechanics will get back to you shortly.</p>
          </div>
          <button onClick={handleReset} className="btn btn-secondary" style={{ width: '100%' }}>
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              placeholder="e.g. Jane Doe"
            />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="e.g. jane@example.com"
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="grid-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="phone" className="form-label">Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control"
                placeholder="(614) 555-0199"
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="bikeModel" className="form-label">Bike Model / Year (Optional)</label>
              <input
                type="text"
                id="bikeModel"
                name="bikeModel"
                value={formData.bikeModel}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g. 1980 Schwinn Traveler"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">How can we help? *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={`form-control ${errors.message ? 'is-invalid' : ''}`}
              placeholder="Describe your bike issue, the parts you need, or what kind of bike you are searching for..."
            />
            {errors.message && <div className="form-error">{errors.message}</div>}
          </div>

          <button type="submit" className="btn btn-mustard" style={{ width: '100%', marginTop: '1rem' }}>
            <span>Send Workbench Request</span>
            <Send size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
