import { useRef } from "react";
import photo from "../assets/photo.jpg";

function HoverZoomImage() {
  const imageRef = useRef(null);

  const zoomIn = () => {
    if (imageRef.current) {
      imageRef.current.style.transform = "scale(1.2)";
    }
  };

  const zoomOut = () => {
    if (imageRef.current) {
      imageRef.current.style.transform = "scale(1)";
    }
  };

  return (
    <div className="card">
      <h2>Hover Zoom Image</h2>

      <div className="image-box">
        <img
          ref={imageRef}
          src={photo}
          alt="Hover zoom"
          className="zoom-image"
          onMouseEnter={zoomIn}
          onMouseLeave={zoomOut}
        />
      </div>
    </div>
  );
}

export default HoverZoomImage;