import { useState, useEffect } from "react";

function App() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    source: "",
    status: "New",
    notes: ""
  });

  useEffect(() => {
    fetch("http://localhost:5000/leads")
      .then(res => res.json())
      .then(data => setLeads(data))
      .catch(err => console.log(err));
  }, []);

  const addLead = async () => {
    if (!form.name || !form.email) return;
    const res = await fetch("http://localhost:5000/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const newLead = await res.json();
    setLeads([...leads, newLead]);
    setForm({ name: "", email: "", source: "", status: "New", notes: "" });
  };

  const updateStatus = async (id, status) => {
    await fetch("http://localhost:5000/leads/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    setLeads(leads.map(function(l) {
      if (l._id === id) {
        return { ...l, status: status };
      }
      return l;
    }));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>CRM - Lead Management</h1>
      <div style={{ background: "#f0f0f0", padding: "20px", marginBottom: "20px" }}>
        <h2>Add New Lead</h2>
        <input
          placeholder="Name"
          value={form.name}
          onChange={function(e) { setForm({ ...form, name: e.target.value }); }}
        />
        <br /><br />
        <input
          placeholder="Email"
          value={form.email}
          onChange={function(e) { setForm({ ...form, email: e.target.value }); }}
        />
        <br /><br />
        <input
          placeholder="Source"
          value={form.source}
          onChange={function(e) { setForm({ ...form, source: e.target.value }); }}
        />
        <br /><br />
        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={function(e) { setForm({ ...form, notes: e.target.value }); }}
        />
        <br /><br />
        <button onClick={addLead}>Add Lead</button>
      </div>
      <h2>Leads ({leads.length})</h2>
      {leads.map(function(lead) {
        return (
          <div key={lead._id} style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "10px" }}>
            <b>{lead.name}</b> - {lead.email}<br />
            Source: {lead.source}<br />
            Notes: {lead.notes}<br />
            Status:
            <select
              value={lead.status}
              onChange={function(e) { updateStatus(lead._id, e.target.value); }}
            >
              <option>New</option>
              <option>Contacted</option>
              <option>Converted</option>
            </select>
          </div>
        );
      })}
    </div>
  );
}

export default App;
