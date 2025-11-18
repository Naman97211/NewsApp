// Import React library and Component class
import React, { Component } from "react";

// NewsItem component - represents a single news article card
// This component displays one news article with image, title, description, etc.
export class NewsItem extends Component {
  // Constructor runs when component is created
  constructor(props) {
    super(props);
    // Component state - data that can change
    this.state = {
      isBookmarked: false, // Whether this article is saved by user
      imageError: false,   // Whether the article image failed to load
    };
  }

  // This runs automatically after component is first displayed
  componentDidMount() {
    // Check if this article is already bookmarked by user
    // Get saved bookmarks from browser storage (localStorage)
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    
    // Check if current article URL exists in bookmarks
    const isBookmarked = bookmarks.some(bookmark => bookmark.url === this.props.newsUrl);
    
    // Update state to show correct bookmark status
    this.setState({ isBookmarked });
  }

  // Function to add or remove article from bookmarks
  toggleBookmark = (e) => {
    e.preventDefault(); // Prevent any default click behavior
    
    // Get article details from props (data passed from parent component)
    const { title, description, imageUrl, newsUrl, author, date, source } = this.props;
    
    // Get current bookmarks from browser storage
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    
    if (this.state.isBookmarked) {
      // Article is already bookmarked, so remove it
      // Filter out this article from bookmarks array
      const updatedBookmarks = bookmarks.filter(bookmark => bookmark.url !== newsUrl);
      
      // Save updated bookmarks back to browser storage
      localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
      
      // Update component state to show it's no longer bookmarked
      this.setState({ isBookmarked: false });
    } else {
      // Article is not bookmarked, so add it
      // Create new bookmark object with all article details
      const newBookmark = { title, description, imageUrl, url: newsUrl, author, date, source };
      
      // Add new bookmark to existing bookmarks
      bookmarks.push(newBookmark);
      
      // Save updated bookmarks to browser storage
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      
      // Update component state to show it's now bookmarked
      this.setState({ isBookmarked: true });
    }
  };

  // Function that runs when article image fails to load
  handleImageError = () => {
    // Set imageError to true so we can show a default image instead
    this.setState({ imageError: true });
  };



  render() {
    let { title, description, imageUrl, newsUrl, author, date, source } = this.props;
    const { isBookmarked, imageError } = this.state;
    
    return (
      <div className="my-3 d-flex justify-content-center">
        <div className={this.props.mode === "dark" ? "dark-card" : "card"}>
          {/* Source Badge */}
          <div className="mySourceBadge">
            <span className="badge rounded-pill bg-danger">
              {source.length > 25 ? source.slice(0, 25) + "..." : source}
            </span>
          </div>

          {/* Bookmark Button */}
          <div className="bookmark-btn" onClick={this.toggleBookmark}>
            <span className={`bookmark-icon ${isBookmarked ? 'bookmarked' : ''}`}>
              {isBookmarked ? '★' : '☆'}
            </span>
          </div>

          {/* Image */}
          <div className={this.props.mode === "dark" ? "dark-image" : "image"}>
            <img
              src={imageError ? "defaultimage.jpg" : imageUrl}
              className="card-img-top"
              style={{ height: "8rem", objectFit: "cover" }}
              alt="NEWS"
              onError={this.handleImageError}
            />
          </div>

          {/* Title */}
          <div className={this.props.mode === "dark" ? "dark-title" : "title"}>
            <h5 className="card-title">{title}</h5>
          </div>

          {/* Description */}
          <div className={this.props.mode === "dark" ? "dark-description" : "description"}>
            <p className="card-text">{description}</p>
          </div>



          {/* Author and Date */}
          <div className="card-meta mb-3">
            <small className={this.props.mode === "dark" ? "text-light" : "text-muted"}>
              By <strong>{author}</strong> • {date}
            </small>
          </div>

          {/* Action Buttons */}
          <div className={this.props.mode === "dark" ? "dark-readMore" : "readMore"}>
            <div className="d-flex justify-content-between align-items-center">
              <a
                href={newsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Read More →
              </a>
              <div className="article-actions">
                <button 
                  className="btn btn-sm btn-outline-secondary me-2"
                  onClick={() => navigator.share && navigator.share({
                    title: title,
                    text: description,
                    url: newsUrl
                  })}
                  title="Share Article"
                >
                  📤
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
