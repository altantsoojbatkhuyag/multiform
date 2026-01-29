"use client";

import { useState } from "react";
import { Header } from "./header";

export default function EmailPhonePage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);
    if (error) setError("");
  };

  const handleBlur = () => {
    if (!isValidEmail(email)) {
      setError("Please provide a valid email address.");
    }
  };
  function isValidEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    return regex.test(String(email).trim());
  }
  return (
    <div>
      <Header />
      <div>
        <input
          type="text"
          value={email}
          onChange={handleChange}
          handleBlur={handleBlur}
          placeholder="you email account"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    </div>
  );
}
