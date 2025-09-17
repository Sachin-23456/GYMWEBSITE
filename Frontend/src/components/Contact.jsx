import React, { useState } from 'react';
import axios from 'axios';                 // ✅ Added axios import
import { toast } from 'react-toastify';    // ✅ Added toast import
import { ClipLoader } from 'react-spinners';

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMail = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:4000/send/mail",
        { name, email, message },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      // ✅ Reset form fields after success
      setName("");
      setEmail("");
      setMessage("");

      toast.success(data.message || "Message sent successfully!");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false); // ✅ Always reset loading
    }
  };

  return (
    <section className="contact">
      <form onSubmit={sendMail}>
        <h1>CONTACT US</h1>

        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"                      // ✅ Correct name attribute
            value={name}                      // ✅ Correct value binding
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"                     // ✅ Correct name attribute
            value={email}                     // ✅ Correct value binding
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Message</label>
          <textarea                           // ✅ Better UX than input for messages
            name="message"                    // ✅ Correct name attribute
            value={message}                    // ✅ Correct value binding
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "15px",
          }}
        >
          {loading && <ClipLoader size={20} color="white" />}
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
