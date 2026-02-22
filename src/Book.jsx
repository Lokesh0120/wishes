import { useState, useRef } from "react";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import "./book.css";

export default function Book() {
  const [page, setPage] = useState(0);
  const totalPages = 4;

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleNext = () => {
    if (page < totalPages) {
      setPage(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage(prev => prev - 1);
    }
  };

  // Touch start
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  // Touch end
  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;

    // Minimum swipe distance
    if (swipeDistance > 50) {
      handleNext(); // Swipe left
    } else if (swipeDistance < -50) {
      handlePrev(); // Swipe right
    }
  };

  return (
    <div className="wrapper">
      <div
        className="book-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className={`book-page ${page >= 1 ? "flip" : ""}`}>
          <div className="face front" style={{ padding: "20px" }}>
            <p>Hey Sharmila! 🎉
              Welcome to my website! Hope you like what you see and have lots of fun browsing around 😄✨</p>
              
          </div>
        </div>

        <div className={`book-page ${page >= 2 ? "flip" : ""}`}>
          <div className="face front" style={{ padding: "20px" }}>
            <h4>Happy Birthday in advance!
              Another year older, wiser… and closer to needing anti-aging cream 😆</h4>
          </div>
        </div>

        <div className={`book-page ${page >= 3 ? "flip" : ""}`}>
          <div className="face front" style={{ padding: "20px" }}><p>Happy Birthday da! 🎉
            Ippo varaikum amma pampering full ah irundhuchu…
            Next year mamiyar rules start aagidum 😂
            So enjoy this “final single freedom birthday”! 😎🎂</p></div>
        </div>

        <div className={`book-page ${page >= 4 ? "flip" : ""}`}>
          <div className="face front" style={{ padding: "20px" }}><p>There is a big surprise waiting for your birthday! 🎁✨
            Please open it only on your birthday — you still have to wait! 😄
            If you really want to open it now, you need to learn the same coding first 😉💻
            If you're interested, come to me and I’ll teach you step by step! <br/>
            Bye bye🖐️</p></div>
        </div>
      </div>

      <div className="btn-group">
        <button
          className="flip-btn"
          onClick={handlePrev}
          disabled={page === 0}
        >
          <FaChevronLeft />
        </button>

        <button
          className="flip-btn"
          onClick={handleNext}
          disabled={page === totalPages}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}