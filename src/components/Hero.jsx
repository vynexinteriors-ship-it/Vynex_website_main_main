import React, { useState } from 'react';

const Hero = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: null,
    message: ''
  });

  const validatePhone = (phone) => {
    // Accept international formats: 10+ digits, spaces, dashes, + sign
    return /^[\d\s\-\+\(\)]{10,}$/.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: false, error: null, message: '' });

    try {
      // Your API call here
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      setFormStatus({
        submitted: true,
        error: false,
        message: 'Thank you! We will contact you soon.'
      });

      setFormData({ name: '', phone: '', city: '' });
    } catch (error) {
      setFormStatus({
        submitted: true,
        error: true,
        message: 'Error submitting form. Please try again.'
      });
      console.error('Form error:', error);
    }
  };
  return (
    <section id="hero" className="section">
      <div className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)',
          gap: '2rem',
          alignItems: 'center'
        }}
      >
        <div>
          <h1>Interiors you’ll love. Without the stress.</h1>
          <p>
            Vynex blends design expertise and smart technology to deliver
            modular kitchens, wardrobes and full‑home interiors in just 45 days.
          </p>
          <p>
            Experience transparent pricing, visualise every corner in 3D and
            move in on time with our dedicated project team.
          </p>
          <button
            className="btn-outline"
            onClick={() =>
              document
                .getElementById('hero-form')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Meet a Vynex Designer
          </button>
        </div>

        <div id="hero-form" className="card" style={{ maxWidth: 420, marginLeft: 'auto' }}>
          <h3>Meet a Vynex Designer</h3>
          <form onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                required
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', marginTop: 4, marginBottom: 12 }}
              />
            </label>
            <label>
              Phone
              <input
                type="tel"
                required
                placeholder="+91‑XXXXXXXXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{ width: '100%', marginTop: 4, marginBottom: 12 }}
              />
              {formData.phone && !validatePhone(formData.phone) && (
                <p className="error-text">Enter a valid phone number (minimum 10 digits)</p>
              )}
            </label>
            <label>
              City
              <select
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                style={{ width: '100%', marginTop: 4, marginBottom: 12 }}
              >
                <option>Choose your city</option>
                <option>Mumbai</option>
                <option>Thane</option>
                <option>Bengaluru</option>
              </select>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" /> Send me updates on WhatsApp
            </label>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 16 }}>
              Book 3D Design Session
            </button>
            <p style={{ fontSize: 12, color: '#757575', marginTop: 8 }}>
              By submitting, you agree to Vynex’s privacy policy and terms of use.
            </p>
          </form>
          {formStatus.submitted && (
            <div className={`form-status ${formStatus.error ? 'error' : 'success'}`}>
              {formStatus.message}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
