import { useState } from "react";
import InnerPage from "../components/InnerPage";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    const message = `Hello Bansi Ice Cream!

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
City: ${form.city}
Message: ${form.message}`;

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <>
      <InnerPage
        number="05"
        eyebrow="CONTACT US"
        title={
          <>
            We would love to <span>hear from you.</span>
          </>
        }
        description="Have a question, business enquiry or feedback? Send us a message."
        image="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1000"
      />

      <section className="section-padding">
        <form className="contact-form" onSubmit={submit}>
          <h2>Send us a message.</h2>

          {[
            ["name", "Your Name", "text"],
            ["phone", "Phone Number", "tel"],
            ["email", "Email Address", "email"],
            ["city", "Your City", "text"],
          ].map(([name, placeholder, type]) => (
            <input
              key={name}
              name={name}
              type={type}
              placeholder={placeholder}
              value={form[name]}
              onChange={update}
              required
            />
          ))}

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={update}
            required
          />

          <button type="submit" className="btn-primary">
            Send Enquiry →
          </button>
        </form>
      </section>
    </>
  );
}
