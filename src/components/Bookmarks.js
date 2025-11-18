// Import React library and Component class
import React, { Component } from "react";
// Import NewsItem component to display each bookmarked article
import NewsItem from "./NewsItem";

// Bookmarks component - displays all articles that user has saved/bookmarked
export class Bookmarks extends Component {
  // Constructor runs when component is created
  constructor(props) {
    super(props);
    // Component state - stores the list of bookmarked articles
    this.state = {
      bookmarks: [], // Array to hold all bookmarked articles
    };
  }

  // This runs automatically after component is first displayed
  componentDidMount() {
    // Load bookmarks from browser storage when component starts
    this.loadBookmarks();
    
    // Listen for changes in browser storage (if user bookmarks/unbookmarks in another tab)
    // This keeps bookmarks synchronized across multiple browser tabs
    window.addEventListener('storage', this.loadBookmarks);
  }

  // This runs when component is about to be removed from the page
  componentWillUnmount() {
    // Remove the storage event listener to prevent memory leaks
    window.removeEventListener('storage', this.loadBookmarks);
  }

  // Function to load bookmarks from browser storage
  loadBookmarks = () => {
    // Get bookmarks from localStorage (browser storage)
    // If no bookmarks exist, use empty array as default
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    
    // Update component state with loaded bookmarks
    this.setState({ bookmarks });
  };

  // Function to clear all bookmarks (delete everything)
  clearAllBookmarks = () => {
    // Ask user to confirm before deleting all bookmarks
    if (window.confirm('Are you sure you want to clear all bookmarks?')) {
      // Remove bookmarks from browser storage
      localStorage.removeItem('bookmarks');
      
      // Update component state to show no bookmarks
      this.setState({ bookmarks: [] });
    }
  };

  render() {
    const { bookmarks } = this.state;

    return (
      <div className="container fade-in" style={{ marginTop: "90px" }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 
            className="myFontForHeadText"
            style={{ color: this.props.mode === "dark" ? "white" : "black" }}
          >
            Your Bookmarks ❤️
          </h1>
          {bookmarks.length > 0 && (
            <button 
              className="btn btn-outline-danger"
              onClick={this.clearAllBookmarks}
            >
              Clear All
            </button>
          )}
        </div>

        {bookmarks.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📚</div>
            <h3 style={{ color: this.props.mode === "dark" ? "white" : "black" }}>
              No bookmarks yet
            </h3>
            <p style={{ color: this.props.mode === "dark" ? "#ccc" : "#666" }}>
              Start bookmarking articles by clicking the heart icon on any news card
            </p>
          </div>
        ) : (
          <>
            <p 
              className="text-center mb-4"
              style={{ color: this.props.mode === "dark" ? "#ccc" : "#666" }}
            >
              You have {bookmarks.length} saved article{bookmarks.length !== 1 ? 's' : ''}
            </p>
            <div className="row">
              {bookmarks.map((bookmark, index) => (
                <div className="col-md-4 mb-4" key={bookmark.url || index}>
                  <NewsItem
                    mode={this.props.mode}
                    title={bookmark.title}
                    description={bookmark.description}
                    imageUrl={bookmark.imageUrl}
                    newsUrl={bookmark.url}
                    author={bookmark.author}
                    date={bookmark.date}
                    source={bookmark.source}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }
}

export default Bookmarks;