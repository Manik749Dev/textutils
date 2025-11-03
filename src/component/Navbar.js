import PropTypes from "prop-types";
import { Link } from "react-router-dom";

export default function Navbar(props) {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}
    >
      <div className="container-fluid">
        {/* <a className="navbar-brand" href="/TextUtils">
          {props.title}</a> */}
        <Link
          className="navbar-brand"
          to="/"
          onClick={() => console.log("clicked")}
        >
          {props.title}
        </Link>
        <button
          className="navbar-toggler btn-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              {/* <a className="navbar-brand" href="#">
                {props.Home}
              </a> */}
              <Link
                className="navbar-brand"
                to="/Home"
                onClick={() => console.log("clicked")}
              >
                {props.Home}
              </Link>
            </li>
            <li className="nav-item">
              {/* <a className="navbar-brand" href="#">
                {props.About}
              </a> */}
              <Link
                className="navbar-brand"
                to="/about"
                onClick={() => console.log("clicked")}
              >
                {props.About}
              </Link>
            </li>
          </ul>
          {/* <form className="d-flex me-2" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-light" type="submit">
              Search
            </button>
          </form> */}

          <div className="d-flex">
            <div
              className="bg-primary rounded mx-2"
              style={{ height: "30px", width: "30px", cursor: "pointer" }}
              onClick={() => {
                props.toggleMode("primary");
              }}
            ></div>
            <div
              className="bg-danger rounded mx-2"
              style={{ height: "30px", width: "30px", cursor: "pointer",border:"1px solid red" }}
              onClick={() => {
                props.toggleMode("danger");
              }}
            ></div>
            <div
              className="bg-success rounded mx-2"
              style={{ height: "30px", width: "30px", cursor: "pointer" }}
              onClick={() => {
                props.toggleMode("success");
              }}
            ></div>
            <div
              className="bg-warning rounded mx-2"
              style={{ height: "30px", width: "30px", cursor: "pointer",border:"1px solid red" }}
              onClick={() => {
                props.toggleMode("warning");
              }}
            ></div>
            <div
              className="bg-light rounded mx-2"
              style={{ height: "30px", width: "30px", cursor: "pointer",border:"1px solid red" }}
              onClick={() => {
                props.toggleMode("light");
              }}
            ></div>
            <div
              className="bg-dark rounded mx-2"
              style={{ height: "30px", width: "30px", cursor: "pointer",border:"1px solid red" }}
              onClick={() => {
                props.toggleMode("dark");
              }}
            ></div>
          </div>
          <div
            className={`form-check form-switch text-${
              props.mode === "light" ? "dark" : "light"
            }`}
          >
            <input
              className="form-check-input"
              onClick={() => props.toggleMode(null)}
              type="checkbox"
              role="switch"
              id="switchCheckDefault"
            />
            <label className="form-check-label" htmlFor="switchCheckDefault">
              Toggle Mode
            </label>
          </div>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  aboutText: PropTypes.string.isRequired,
};

Navbar.defaultProps = {
  title: "Set title here",
  aboutText: "About",
};
