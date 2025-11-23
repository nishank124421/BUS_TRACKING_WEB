import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import '../css/PROJECT/newdashboard.css';
import '../css/PROJECT/review.css';

const API_URL = "http://localhost:3000/reviews";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    route: '',
    rating: 0,
    text: ''
  });
  const [selectedRating, setSelectedRating] = useState(0);
  const [loading, setLoading] = useState(false);

  // Get current user name
  const getCurrentUserName = () => {
    try {
      const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
      return user.name || 'Anonymous User';
    } catch {
      return 'Anonymous User';
    }
  };

  // Check if review belongs to current user
  const isMyReview = (review) => {
    const currentUser = getCurrentUserName();
    const reviewAuthor = review.author || review.userName || '';
    return reviewAuthor === currentUser && currentUser !== 'Anonymous User';
  };

  // Delete review
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      // Try to delete from API if we have a valid ID (not a temp ID)
      if (reviewId && !reviewId.startsWith('temp_')) {
        const response = await fetch(`${API_URL}/${reviewId}`, {
          method: 'DELETE'
        });

        if (!response.ok) {
          throw new Error('Failed to delete review from API');
        }
      }

      // Remove from state (works for both API and local reviews)
      setReviews(prevReviews => prevReviews.filter(review => {
        const id = review.id || review._id || '';
        return id !== reviewId;
      }));
      
      alert('Review deleted successfully!');
    } catch (error) {
      console.error('Error deleting review:', error);
      // Still remove from UI even if API fails
      setReviews(prevReviews => prevReviews.filter(review => {
        const id = review.id || review._id || '';
        return id !== reviewId;
      }));
      alert('Review deleted locally (API may be unavailable)');
    }
  };

  // Format relative time
  const formatRelativeTime = (date) => {
    const now = new Date();
    const diffMs = now - new Date(date);
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`;
    if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
    if (diffDays < 7) return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} ${Math.floor(diffDays / 7) === 1 ? 'week' : 'weeks'} ago`;
    return `${Math.floor(diffDays / 30)} ${Math.floor(diffDays / 30) === 1 ? 'month' : 'months'} ago`;
  };

  // Create star rating display
  const createStarRating = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i}>{i < rating ? '★' : '☆'}</span>
    ));
  };

  // Load reviews from API
  const loadReviews = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          // Sort by date (newest first)
          const sortedReviews = data.sort((a, b) => 
            new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0)
          );
          setReviews(sortedReviews);
        }
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  // Save review to API
  const saveReview = async (reviewData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(reviewData)
      });

      if (response.ok) {
        return await response.json();
      } else {
        throw new Error('Failed to save review');
      }
    } catch (error) {
      console.error('Error saving review:', error);
      // Return the review data even if API fails
      return reviewData;
    }
  };

  // Load reviews on component mount
  useEffect(() => {
    loadReviews();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.route) {
      alert('Please select a route');
      return;
    }

    if (!selectedRating) {
      alert('Please select a rating');
      return;
    }

    if (!formData.text.trim()) {
      alert('Please write a review');
      return;
    }

    setLoading(true);

    const reviewData = {
      route: formData.route,
      rating: selectedRating,
      text: formData.text.trim(),
      reviewText: formData.text.trim(),
      author: getCurrentUserName(),
      userName: getCurrentUserName(),
      date: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    try {
      const savedReview = await saveReview(reviewData);
      
      // Add ID to review data if API returned it
      const reviewWithId = savedReview.id || savedReview._id 
        ? savedReview 
        : { ...reviewData, id: savedReview.id || savedReview._id || `temp_${Date.now()}` };
      
      // Add to reviews list immediately (at the beginning)
      setReviews(prevReviews => [reviewWithId, ...prevReviews]);
      
      // Show success message
      alert('Your review has been submitted successfully!');
      
      // Reset form
      setFormData({ route: '', rating: 0, text: '' });
      setSelectedRating(0);
    } catch (error) {
      alert('Error submitting review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle rating selection
  const handleRatingClick = (rating) => {
    setSelectedRating(rating);
    setFormData(prev => ({ ...prev, rating }));
  };

  return (
    <div className="container">
      <Sidebar />
      
      <div className="main-content">
        <div className="header-banner">
          <div className="banner-content">
            <h1>Bus Reviews</h1>
            <p>Share your experience and read reviews from other passengers</p>
          </div>
          <div className="header-icons">
            <span className="hamburger-icon">≡</span>
            <span className="user-profile-icon">👤</span>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">★</div>
            <div className="stat-content">
              <h3>4.2</h3>
              <p>Average Rating</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-content">
              <h3>{reviews.length + 5}</h3>
              <p>Total Reviews</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👍</div>
            <div className="stat-content">
              <h3>89%</h3>
              <p>Positive Reviews</p>
            </div>
          </div>
        </div>

        <div className="review-form-section">
          <h2>Write a Review</h2>
          <form className="review-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="routeSelect">Select Route</label>
                <select 
                  id="routeSelect" 
                  required
                  value={formData.route}
                  onChange={(e) => setFormData(prev => ({ ...prev, route: e.target.value }))}
                >
                  <option value="">Choose a route</option>
                  <option value="HR26">HR26 - Chandigarh to Ambala</option>
                  <option value="PB21">PB21 - Ludhiana to Patiala</option>
                  <option value="PB07">PB07 - Amritsar to Jalandhar</option>
                </select>
              </div>
              <div className="form-group">
                <label>Rating</label>
                <div className="review-rating">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <React.Fragment key={rating}>
                      <input 
                        type="radio" 
                        id={`star${rating}`} 
                        name="rating" 
                        value={rating}
                        checked={selectedRating === rating}
                        onChange={() => handleRatingClick(rating)}
                      />
                      <label 
                        htmlFor={`star${rating}`}
                        className={selectedRating >= rating ? 'selected' : ''}
                        onClick={() => handleRatingClick(rating)}
                      >
                        ★
                      </label>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group form-group--full">
                <label htmlFor="reviewText">Your Review</label>
                <textarea 
                  id="reviewText" 
                  rows="4" 
                  placeholder="Write your review here...(max 200 words)" 
                  required
                  value={formData.text}
                  onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form__actions">
                <button type="submit" className="btn btn--primary" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="reviews-section">
          <div className="section-header">
            <h2>Recent Reviews</h2>
            <div className="sort-options">
              <select>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rating</option>
                <option value="lowest">Lowest Rating</option>
              </select>
            </div>
          </div>

          <div className="reviews-list">
            {/* Display API reviews first (newest) */}
            {reviews.map((review, index) => {
              const reviewId = review.id || review._id || `temp_${index}`;
              const canDelete = isMyReview(review);
              
              return (
                <div key={reviewId || index} className="review-card">
                  <div className="review-header">
                    <div className="review-route">{review.route || 'N/A'}</div>
                    <div className="review-rating-display">
                      {createStarRating(review.rating)}
                    </div>
                  </div>
                  <div className="review-content">
                    <div className="review-text">
                      {review.text || review.reviewText || ''}
                    </div>
                  </div>
                  <div className="review-meta">
                    <span className="review-author">
                      {review.author || review.userName || 'Anonymous'}
                    </span>
                    <span className="review-date">
                      {formatRelativeTime(review.date || review.createdAt || new Date())}
                    </span>
                  </div>
                  {canDelete && (
                    <button 
                      className="delete-review-btn"
                      onClick={() => handleDeleteReview(reviewId)}
                      title="Delete this review"
                    >
                      🗑️ Delete
                    </button>
                  )}
                </div>
              );
            })}

            {/* Sample reviews (fallback if no API reviews) */}
            {reviews.length === 0 && (
              <>
                <div className="review-card">
                  <div className="review-header">
                    <div className="review-route">HR26</div>
                    <div className="review-rating-display">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>
                  <div className="review-content">
                    <div className="review-text">
                      Excellent service! The bus was clean, comfortable, and arrived exactly on time. The driver was professional and the journey was smooth. Highly recommended for anyone traveling between Chandigarh and Ambala.
                    </div>
                  </div>
                  <div className="review-meta">
                    <span className="review-author">Rajesh Kumar</span>
                    <span className="review-date">2 days ago</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="load-more">
            <button className="load-more-btn" onClick={loadReviews}>
              + Load More Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;


