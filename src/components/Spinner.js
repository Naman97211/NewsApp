// Import React library
import React from "react";
// Import the loading animation image
import loading from "./loadrr.gif";

// Spinner component - shows a loading animation while content is being fetched
// This is a functional component (simpler than class component)
// It doesn't need state or lifecycle methods, just displays a loading image
export default function Spinner() {
  return (
    // Container div for the loading spinner
    <div className="text-center my-4">
      {/* Loading image that spins/animates to show something is loading */}
      <img 
        src={loading}           // Source of the loading gif
        alt="loading"           // Alt text for accessibility
        className="loadingImage" // CSS class for styling
        style={{
          width: "50px",         // Set width of loading image
          height: "50px"        // Set height of loading image
        }}
      />
      {/* Optional loading text */}
      <p className="mt-2 text-muted">Loading news...</p>
    </div>
  );
}
