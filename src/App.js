// Import CSS styles for the entire app
import "./App.css";

// Import React library and Component class for creating class-based components
import React, { Component } from "react";

// Import all the custom components we created
import Navbar from "./components/Navbar";     // Navigation bar at the top
import Footer from "./components/Footer";     // Footer at the bottom
import News from "./components/News";         // Main news display component
import SearchNews from "./components/SearchNews"; // Search results component
import Bookmarks from "./components/Bookmarks";   // Saved articles component

// Import routing components to handle different pages/URLs
import { HashRouter as Router, Routes, Route } from "react-router-dom";

// Import loading bar component to show progress when loading
import LoadingBar from "react-top-loading-bar";

// Main App component - this is the root component that contains everything
export default class App extends Component {
  
  // API Key Configuration
  // Option 1: Use live news from NewsAPI (requires API key)
  // apiKey = process.env.REACT_APP_NEWS_API_KEY; 
  
  // Option 2: Use static JSON data (current setup - no API key needed)
  // This is better for learning and demo purposes as it doesn't require API registration
  apiKey = null; 

  // Component state - this holds all the data that can change in our app
  state = {
    progress: 0,  // Loading bar progress (0-100)
    mode: localStorage.getItem('theme') || 'light',  // Dark or light theme (saved in browser)
    searchQuery: '',  // What the user is searching for
  };

  // Configuration for all news categories
  // Each object defines a route (URL path) and its corresponding news category
  newsCategories = [
    { path: "/", category: "general", headText: "BuzzBreif", key: "general" },           // Home page
    { path: "/sports", category: "sports", headText: "Sports", key: "sports" },          // Sports news
    { path: "/business", category: "business", headText: "Business", key: "business" },    // Business news
    { path: "/entertainment", category: "entertainment", headText: "Entertainment", key: "entertainment" }, // Entertainment
    { path: "/health", category: "health", headText: "Health", key: "health" },          // Health news
    { path: "/science", category: "science", headText: "Science", key: "science" },       // Science news
    { path: "/technology", category: "technology", headText: "Technology", key: "technology" }, // Tech news
  ];

  // This function runs automatically when the component first loads
  componentDidMount() {
    // Apply the saved theme (dark/light) when the app starts
    this.applyTheme(this.state.mode);
  }

  // Function to update the loading bar progress
  // Takes a number from 0-100 and updates the loading bar
  setProgress = (progress) => {
    this.setState({ progress: progress });
  };

  // Function to apply dark or light theme to the entire page
  applyTheme = (mode) => {
    if (mode === "dark") {
      // Dark theme: dark background, white text
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "white";
    } else {
      // Light theme: white background, black text
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  };

  // Function to switch between dark and light themes
  toggleMode = () => {
    // If current mode is light, switch to dark, and vice versa
    const newMode = this.state.mode === "light" ? "dark" : "light";
    
    // Update the state with new theme
    this.setState({ mode: newMode });
    
    // Save the theme preference in browser storage so it persists
    localStorage.setItem('theme', newMode);
    
    // Apply the new theme to the page
    this.applyTheme(newMode);
  };

  // Function to handle when user searches for something
  handleSearch = (query) => {
    // Update the search query in state
    this.setState({ searchQuery: query });
  };


  // Helper function to create a News component for each category
  // This prevents code repetition since all categories use the same News component
  renderNewsRoute = (categoryConfig) => {
    return (
      <News
        mode={this.state.mode}                    // Pass current theme (dark/light)
        toggleMode={this.toggleMode}              // Pass function to toggle theme
        setProgress={this.setProgress}            // Pass function to update loading bar
        apiKey={this.apiKey}                      // Pass API key (null for static data)
        key={categoryConfig.key}                  // Unique key for React rendering
        headText={categoryConfig.headText}        // Title to display (e.g., "Sports")
        country="us"                              // Country for news (US)
        category={categoryConfig.category}        // News category (sports, tech, etc.)
      />
    );
  };

  // The render method - this defines what appears on the screen
  render() {
    return (
      // Main app container with theme class for styling
      <div className={`app ${this.state.mode}`}>
        
        {/* Loading bar that appears at the top when content is loading */}
        <LoadingBar 
          color="#F7CE4C"                    // Yellow color for the loading bar
          progress={this.state.progress}     // Current progress (0-100)
          height={3}                        // Height in pixels
        />
        
        {/* Router handles different URLs/pages in our single-page app */}
        <Router>
          
          {/* Navigation bar - appears on every page */}
          <Navbar 
            mode={this.state.mode}           // Current theme for styling
            toggleMode={this.toggleMode}     // Function to switch themes
            onSearch={this.handleSearch}     // Function to handle search
          />

          {/* Routes define what component to show for each URL */}
          <Routes>
            
            {/* Automatically create routes for all news categories */}
            {/* This loops through our newsCategories array and creates a route for each */}
            {this.newsCategories.map((categoryConfig) => (
              <Route
                key={categoryConfig.key}                    // Unique identifier
                path={categoryConfig.path}                  // URL path (e.g., "/sports")
                element={this.renderNewsRoute(categoryConfig)} // Component to show
              />
            ))}

            {/* Search results page - shows when user searches */}
            <Route
              path="/search"                  // URL: /search
              element={
                <SearchNews
                  mode={this.state.mode}              // Theme for styling
                  setProgress={this.setProgress}      // Loading bar function
                  searchQuery={this.state.searchQuery} // What user searched for
                />
              }
            />
            
            {/* Bookmarks page - shows saved articles */}
            <Route
              path="/bookmarks"               // URL: /bookmarks
              element={
                <Bookmarks
                  mode={this.state.mode}      // Theme for styling
                />
              }
            />
          </Routes>
        </Router>
        
        {/* Footer appears at the bottom of every page */}
        <Footer mode={this.state.mode} />
      </div>
    );
  }
}
