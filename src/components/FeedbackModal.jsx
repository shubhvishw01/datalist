import React, { useContext, useState, useEffect } from "react";
import { PostsContext } from "../context/PostsContext";

export default function FeedbackModal() {
  const { feedbackOpen, closeFeedback } = useContext(PostsContext);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    country: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!feedbackOpen) reset();
  }, [feedbackOpen]);

  function reset() {
    setForm({
      firstName: "",
      lastName: "",
      address: "",
      country: "",
      email: "",
      phone: "",
    });
    setErrors({});
  }

  function validate() {
    const e = {};

    if (!form.firstName.trim()) e.firstName = "Enter First Name";
    if (!form.lastName.trim()) e.lastName = "Enter Last Name";
    if (!form.address.trim()) e.address = "Enter Address";
    if (!form.country.trim()) e.country = "Enter Country";

    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
      e.email = "Valid Email ID required";

    if (!form.phone.match(/^[0-9]{10}$/))
      e.phone = "Enter valid 10-digit Phone Number";

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;

    alert("Feedback submitted — thank you!");

    reset();
    closeFeedback();
  }

  if (!feedbackOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Thank You so much for taking the time</h3>
        <p>Please provie the below details!</p>

        <form onSubmit={submit}>
          <label>
            First Name:
            <input
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            {errors.firstName && (
              <small className="err">{errors.firstName}</small>
            )}
          </label>

          <label>
            Last Name:
            <input
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
            {errors.lastName && (
              <small className="err">{errors.lastName}</small>
            )}
          </label>

          <label>
            Address:
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
            {errors.address && <small className="err">{errors.address}</small>}
          </label>

          <label>
            Country:
            <input
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
            />
            {errors.country && <small className="err">{errors.country}</small>}
          </label>

          <label>
            Email ID:
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <small className="err">{errors.email}</small>}
          </label>

          <label>
            Phone Number:
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            {errors.phone && <small className="err">{errors.phone}</small>}
          </label>

          <div className="modal-actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                reset();
                closeFeedback();
              }}
            >
              Cancel
            </button>
            <button type="submit" className="btn primary">
              Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
