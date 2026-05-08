import { useState } from "react";

const initialFormState = {
  title: "",
  description: ""
};

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState(initialFormState);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    if (error) {
      setError("");
    }

    setFormData((currentData) => ({
      ...currentData,
      [name]: name === "image" ? value.toUpperCase().slice(0, 2) : value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in both fields.");
      return;
    }

    onAddProject({
      id: crypto.randomUUID(),
      title: formData.title.trim(),
      description: formData.description.trim()
    });

    setFormData(initialFormState);
    setError("");
  }

  return (
    <section className="form-section">
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
        />

        {error ? (
          <p className="form-error" role="alert">{error}</p>
        ) : null}

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default ProjectForm;
