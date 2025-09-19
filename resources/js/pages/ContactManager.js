import React, { useState } from "react";

function ContactManager() {
  const [contacts, setContacts] = useState([
    { name: "John Doe", email: "john@example.com", message: "Interested in dog food" },
    { name: "Jane Smith", email: "jane@example.com", message: "Do you sell cat toys?" }
  ]);

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Customer Inquiries</h2>
      <ul className="space-y-4">
        {contacts.map((c, i) => (
          <li key={i} className="p-4 border rounded shadow bg-white">
            <p><strong>Name:</strong> {c.name}</p>
            <p><strong>Email:</strong> {c.email}</p>
            <p><strong>Message:</strong> {c.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactManager;
