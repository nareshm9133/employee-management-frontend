import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function Dashboard() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);

  const email = localStorage.getItem("userEmail");

  useEffect(() => {
    loadNotes();
    // eslint-disable-next-line
  }, []);

  const loadNotes = async () => {

    try {
      const response = await axios.get(
        `http://localhost:8080/api/notes/${email}`
      );

      setNotes(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const addNote = async () => {

    try {

      await axios.post(
        "http://localhost:8080/api/notes",
        {
          title,
          description,
          email
        }
      );

      setTitle("");
      setDescription("");

      loadNotes();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteNote = async (id) => {

    try {

      await axios.delete(
        `http://localhost:8080/api/notes/${id}`
      );

      loadNotes();

    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {

    localStorage.removeItem("userEmail");
    window.location.href = "/";

  };

  return (
    <div>

      <div className="header">
        <h2>Employee Management</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="dashboard-container">

        <div className="note-form">

          <h3>Add Note</h3>

          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button onClick={addNote}>
            Save Note
          </button>

        </div>

        <div className="notes-section">

          <h3>My Notes</h3>

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {notes.map((note) => (

                <tr key={note.id}>

                  <td>{note.id}</td>
                  <td>{note.title}</td>
                  <td>{note.description}</td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteNote(note.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;