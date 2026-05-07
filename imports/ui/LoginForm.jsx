// imports/ui/LoginForm.jsx
import React, { useState } from "react";
import { Meteor } from "meteor/meteor";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    Meteor.loginWithPassword(email, password, err => {
      if (err) setError(err.reason);
      else setError("");
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 8, color: '#2d3748', fontWeight: 700 }}>Log In</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        style={{ padding: '0.6rem 0.9rem', borderRadius: 8, border: '1px solid #cbd5e0', fontSize: '1rem', outline: 'none' }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        style={{ padding: '0.6rem 0.9rem', borderRadius: 8, border: '1px solid #cbd5e0', fontSize: '1rem', outline: 'none' }}
      />
      <button type="submit" style={{ padding: '0.65rem', borderRadius: 8, background: '#3182ce', color: '#fff', fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer' }}>Log In</button>
      {error && <div style={{ color: '#e53e3e', textAlign: 'center' }}>{error}</div>}
    </form>
  );
};