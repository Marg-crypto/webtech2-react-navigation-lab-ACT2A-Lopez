import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return <h2>About Page</h2>;
}

function Contact() {
  return <h2>Contact Page</h2>;
}

function Home() {
  return (
    <div className="container text-center mt-5">
      <h2 className="display-4 fw-bold mb-4">Welcome to the Home Page</h2>
      <p className="lead mb-5">Explore the resources and documentation below:</p>

      <div className="d-flex flex-column align-items-center gap-3">
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-lg w-50"
        >
          Go to React Docs
        </a>
        <a
          href="/files/guide.pdf"
          target="_blank"
          className="btn btn-success w-50"
        >
          📄 Download Guide (PDF)
        </a>
        <a
          href="/files/manual.pdf"
          target="_blank"
          className="btn btn-outline-secondary w-50"
        >
          📘 View Manual
        </a>
        <a href="#section1" className="btn btn-info w-50">
          Jump to Section 1
        </a>
        <a href="#section2" className="btn btn-warning w-50">
          Jump to Section 2
        </a>
      </div>

      <div className="mt-5 pt-5" id="section1">
        <h3 className="text-primary">Section 1</h3>
        <p className="text-muted">This is a specific point in the page.</p>
      </div>

      <div className="mt-5 pt-5" id="section2">
        <h3 className="text-success">Section 2</h3>
        <p className="text-muted">This is another section of the page.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
