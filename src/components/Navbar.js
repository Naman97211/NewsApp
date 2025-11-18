// Import React library and Component class for creating class-based components
import React, { Component } from "react";
// Import Link for navigation between pages without page refresh
import { Link, useNavigate } from "react-router-dom";

// Import images for the navbar
import loading from "./loadrr.gif";        // Logo/icon image
import darkmodeImg from "./darkmode.png";   // Dark mode toggle image
import lightmodeImg from "./lightmode.png"; // Light mode toggle image

// Navbar component - this creates the navigation bar at the top of every page
export default class Navbar extends Component {
  // Constructor runs when component is created
  constructor(props) {
    super(props);
    // Component state - stores data that can change
    this.state = {
      searchInput: "", // What user types in search box
    };
  }

  // Function that runs when user types in search box
  handleSearchChange = (e) => {
    // Update state with what user typed
    this.setState({ searchInput: e.target.value });
  };

  // Function that runs when user submits search form (presses Enter or clicks search)
  handleSearchSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    
    // Only search if user actually typed something (not just spaces)
    if (this.state.searchInput.trim()) {
      // Tell parent component (App.js) what user searched for
      this.props.onSearch(this.state.searchInput);
      // Navigate to search results page
      window.location.hash = "/search";
    }
  };

  // The render method - defines what appears on screen
  render() {
    return (
      <div>
        {/* Main navigation bar - stays at top of page (fixed-top) */}
        <nav
          className={`navbar  fixed-top navbar-expand-lg navbar-${this.props.mode} `}
          style={{
            // Change background color based on theme (dark/light)
            backgroundColor: this.props.mode === "dark" ? "black" : "#F7CE4C",
            color: this.props.mode === "dark" ? "white" : "black",
          }}
        >
          {/* Container for navbar content */}
          <div className="container-fluid">
            
            {/* Logo/Icon - clicking takes you to home page */}
            <Link to="/">
              <div>
                <img className="titleIcon" src={loading} alt="icon" />{" "}
              </div>
            </Link>
            
            {/* App name/brand - also links to home page */}
            <Link className="navbar-brand myFontForTitle" to="/">
              BuzzBreif
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 myFontForNavIcons">
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/"
                  >
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/sports"
                  >
                    Sports
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/business"
                  >
                    Business
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/entertainment"
                  >
                    Entertainment
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/health"
                  >
                    Health
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/science"
                  >
                    Science
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/technology"
                  >
                    Technology
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={
                      this.props.mode === "dark"
                        ? { color: "white" }
                        : { color: "black" }
                    }
                    to="/bookmarks"
                  >
                    Bookmarks ❤️
                  </Link>
                </li>
              </ul>
              
              {/* Search Form */}
              <form className="d-flex search-form me-3" onSubmit={this.handleSearchSubmit}>
                <input
                  className={`form-control me-2 search-input ${this.props.mode === "dark" ? "dark-search" : ""}`}
                  type="search"
                  placeholder="Search news..."
                  value={this.state.searchInput}
                  onChange={this.handleSearchChange}
                />
                <button 
                  className="btn btn-outline-primary search-btn" 
                  type="submit"
                  disabled={!this.state.searchInput.trim()}
                >
                  🔍
                </button>
              </form>

              <div className="navbar-actions d-flex align-items-center">
                <div
                  className="mode-toggle"
                  onClick={this.props.toggleMode}
                  title={`Switch to ${
                    this.props.mode === "light" ? "Dark" : "Light"
                  } Mode`}
                >
                  <img
                    src={this.props.mode === "light" ? lightmodeImg : darkmodeImg}
                    alt={`Switch to ${
                      this.props.mode === "light" ? "dark" : "light"
                    } mode`}
                    className={`bee ${
                      this.props.mode === "light" ? "buzzing" : "sleeping"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}
