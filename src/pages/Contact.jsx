
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <div className="contact-container">

      <div className="contact-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact <span>Us.</span></h1>
        <p>
          Have questions or suggestions? We'd love to hear from you.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows="5"
            required
          />
        </div>

        <button type="submit" className="submit-button">
          Send Message
        </button>

        {submitted && (
          <p className="success-message" role="status">
            Thank you! Your message has been submitted successfully.
          </p>
        )}

      </form>
    </div>
  );
}

export default Contact;
