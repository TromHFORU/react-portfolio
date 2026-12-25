import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    setIsSuccess(false);

    const formData = new FormData(event.target);
    formData.append("access_key", "a953da46-db2b-47b3-9e85-d3008883c9d4");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setResult("Form Submitted Successfully!");
        event.target.reset();
      } else {
        setIsSuccess(false);
        setResult(data.message || "Error submitting form.");
      }
    } catch (error) {
      setIsSuccess(false);
      setResult("Network error. Please try again.");
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-container">
        <span className="section-badge">Get In Touch</span>
        <h1 className="section-title">Contact Me</h1>
        <p className="contact-subtitle">
          Have a project idea or a question? Send a message below and I'll get
          back to you soon.
        </p>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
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
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Submit Form
          </button>

          {result && (
            <span className={`form-status ${isSuccess ? "success" : "error"}`}>
              {result}
            </span>
          )}
        </form>
      </div>
    </section>
  );
}
