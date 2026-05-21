import { useState } from "react";
import "./App.css";

import {
  FaMoon,
  FaSun,
  FaUsers,
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

function App() {
  const starterData = [
    {
      id: "2026-001",
      name: "Juan Dela Cruz",
      course: "BSIT",
      year: "3rd Year",
      status: "Active",
    },
    {
      id: "2026-002",
      name: "Maria Santos",
      course: "BSCS",
      year: "2nd Year",
      status: "Pending",
    },
    {
      id: "2026-003",
      name: "Carlo Reyes",
      course: "BSIS",
      year: "1st Year",
      status: "Active",
    },
  ];

  const emptyForm = {
    id: "",
    name: "",
    course: "BSIT",
    year: "1st Year",
    status: "Active",
  };

  const [darkMode, setDarkMode] = useState(true);
  const [students, setStudents] = useState(starterData);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState(false);
  const [remove, setRemove] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase()) ||
      student.id.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditing(false);
    setForm(emptyForm);
    setModal(true);
  };

  const openEdit = (student) => {
    setEditing(true);
    setForm(student);
    setModal(true);
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (editing) {
      setStudents(
        students.map((s) => (s.id === form.id ? form : s))
      );
    } else {
      setStudents([...students, form]);
    }

    setModal(false);
    setForm(emptyForm);
  };

  const deleteStudent = () => {
    setStudents(
      students.filter((s) => s.id !== selected.id)
    );

    setRemove(false);
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <aside className="sidebar">
        <div className="brand">
          <h2>SMS</h2>
        </div>

        <nav>
          <div className="nav active">
            <FaChartBar />
            Dashboard
          </div>

          <div className="nav">
            <FaUsers />
            Students
          </div>

          <div className="nav">
            <FaCog />
            Settings
          </div>
        </nav>
      </aside>

      <main className="content">
        <header className="header">
          <div>
            <h1>Student Management System</h1>
          </div>

          <div className="header-actions">
            <button
              className="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>

            <button
              className="add-btn"
              onClick={openAdd}
            >
              <FaPlus />
              Add Student
            </button>
          </div>
        </header>

        <section className="cards">
          <div className="card">
            <span>Total Students</span>

            <h2>{students.length}</h2>
          </div>

          <div className="card">
            <span>Pending</span>

            <h2>
              {
                students.filter(
                  (s) => s.status === "Pending"
                ).length
              }
            </h2>
          </div>

          <div className="card">
            <span>Courses</span>

            <h2>12</h2>
          </div>
        </section>

        <section className="toolbar">
          <div className="search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>
        </section>

        <section className="table-card">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Year</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="empty"
                  >
                    No students found.
                  </td>
                </tr>
              ) : (
                filtered.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>

                    <td>{student.name}</td>

                    <td>{student.course}</td>

                    <td>{student.year}</td>

                    <td>
                      <span
                        className={
                          student.status === "Active"
                            ? "badge green"
                            : "badge yellow"
                        }
                      >
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="icon view"
                        onClick={() => {
                          setSelected(student);
                          setView(true);
                        }}
                      >
                        <FaEye />
                      </button>

                      <button
                        className="icon edit"
                        onClick={() =>
                          openEdit(student)
                        }
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="icon delete"
                        onClick={() => {
                          setSelected(student);
                          setRemove(true);
                        }}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

        {modal && (
          <div className="overlay">
            <div className="modal">
              <h2>
                {editing
                  ? "Edit Student"
                  : "Add Student"}
              </h2>

              <form onSubmit={submitForm}>
                <input
                  required
                  placeholder="Student ID"
                  value={form.id}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      id: e.target.value,
                    })
                  }
                />

                <input
                  required
                  placeholder="Student Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                />

                <select
                  value={form.course}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      course: e.target.value,
                    })
                  }
                >
                  <option>BSIT</option>
                  <option>BSCS</option>
                  <option>BSIS</option>
                </select>

                <select
                  value={form.year}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      year: e.target.value,
                    })
                  }
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>

                <div className="actions">
                  <button
                    type="button"
                    className="secondary"
                    onClick={() =>
                      setModal(false)
                    }
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {view && selected && (
          <div className="overlay">
            <div className="modal">
              <h2>Student Details</h2>

              <p>
                <strong>ID:</strong> {selected.id}
              </p>

              <p>
                <strong>Name:</strong> {selected.name}
              </p>

              <p>
                <strong>Course:</strong> {selected.course}
              </p>

              <p>
                <strong>Year:</strong> {selected.year}
              </p>

              <p>
                <strong>Status:</strong> {selected.status}
              </p>

              <button
                className="primary close"
                onClick={() => setView(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {remove && selected && (
          <div className="overlay">
            <div className="modal">
              <h2>Delete Student</h2>

              <p>
                Delete {selected.name}?
              </p>

              <div className="actions">
                <button
                  className="secondary"
                  onClick={() =>
                    setRemove(false)
                  }
                >
                  Cancel
                </button>

                <button
                  className="danger"
                  onClick={deleteStudent}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;