import React, { useRef, useEffect, useState } from 'react';
import '../css/ImageCarousel.css';

const ImageCarousel = ({ images, removeCarousel }) => {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      // Save scroll position before showModal — it auto-focuses and can cause a scroll jump
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      dialog.showModal();
      // Restore scroll position
      window.scrollTo(scrollX, scrollY);
    }
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
    if (removeCarousel) {
      removeCarousel();
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  const scrollTo = (index) => {
    if (scrollRef.current) {
      const containerWidth = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({
        left: index * containerWidth,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const newIndex = Math.max(0, currentIndex - 1);
    scrollTo(newIndex);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    const newIndex = Math.min(images.length - 1, currentIndex + 1);
    scrollTo(newIndex);
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const containerWidth = scrollRef.current.clientWidth;
      const index = Math.round(scrollPosition / containerWidth);
      if (index !== currentIndex) {
        setCurrentIndex(index);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="carousel-dialog"
      onClick={handleBackdropClick}
      onClose={handleClose}
    >
      <div className="carousel-container">
        <button className="carousel-close" onClick={handleClose} aria-label="Close modal">
          &times;
        </button>

        {images.length > 1 && (
          <button 
            className="carousel-nav carousel-prev" 
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Previous image"
          >
            &#10094;
          </button>
        )}

        <div 
          className="carousel-images" 
          ref={scrollRef}
          onScroll={handleScroll}
        >
          {images.map((imgSrc, index) => (
            <div key={index} className="carousel-image-wrapper">
              <img src={imgSrc} alt={`Screenshot ${index + 1}`} className="carousel-image" />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <button 
            className="carousel-nav carousel-next" 
            onClick={handleNext}
            disabled={currentIndex === images.length - 1}
            aria-label="Next image"
          >
            &#10095;
          </button>
        )}

        {images.length > 1 && (
          <div className="carousel-dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); scrollTo(index); }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
};

export default ImageCarousel;
