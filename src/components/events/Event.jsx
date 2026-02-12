import React, { useEffect, useState } from "react";
import "./Event.css";

const API = import.meta.env.VITE_API_BASE_URL;

export default function Event() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const domain = localStorage.getItem("domain");

  const [form, setForm] = useState({
    title: "",
    // description: "",
    eventDate: "",
    location: "",
    imageBase64: "",
  });

  const fetchEvents = async () => {
    const res = await fetch(`${API}/api/events`, {
      headers: { "x-domain": domain },
    });
    const data = await res.json();
    setEvents(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    if (!domain) return alert("Domain missing");
    fetchEvents();
  }, [domain]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const reader = new FileReader();
      reader.onloadend = () =>
        setForm({ ...form, imageBase64: reader.result });
      reader.readAsDataURL(files[0]);
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editId
      ? `${API}/api/events/${editId}`
      : `${API}/api/events`;

    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "x-domain": domain,
      },
      body: JSON.stringify(form),
    });

    resetForm();
    fetchEvents();
  };

  const handleEdit = (e) => {
    setForm(e);
    setEditId(e._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;

    await fetch(`${API}/api/events/${id}`, {
      method: "DELETE",
      headers: { "x-domain": domain },
    });

    fetchEvents();
  };

  const resetForm = () => {
    setForm({
      title: "",
    //   description: "",
      eventDate: "",
      location: "",
      imageBase64: "",
    });
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div className="event-container">
      <h1>Events</h1>

      <button className="primary-btn" onClick={() => setShowForm(true)}>
        + Add Event
      </button>

      {showForm && (
        <form className="event-form" onSubmit={handleSubmit}>
          <input name="title" placeholder="Event Title" value={form.title} onChange={handleChange} required />
          <input type="file" name="image" accept="image/*" onChange={handleChange} />
          <input name="eventDate" placeholder="Event Date" value={form.eventDate} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
          {/* <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required /> */}

          <div className="form-actions">
            <button className="primary-btn">{editId ? "Update" : "Add"}</button>
            <button type="button" className="secondary-btn" onClick={resetForm}>Cancel</button>
          </div>
        </form>
      )}

      <div className="event-list">
        {events.map((e) => (
          <div className="event-card" key={e._id}>
            <img src={e.image || "https://via.placeholder.com/300x200"} alt={e.title} />
            <h3>Title :- {e.title}</h3>
            {/* <p>Event Description :- {e.description}</p> */}
            <span>Event Date:- {e.eventDate} </span>
            <p>event Loaction :-{e.location}</p>
            <div className="card-actions">
              <button className="edit-btn" onClick={() => handleEdit(e)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(e._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
