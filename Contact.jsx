import { useState } from "react";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      form.name === "" ||
      form.email === "" ||
      form.message === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    alert("Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <section className="contact">

      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button className="btn">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;