import { useRef } from "react";
import videoFile from "../assets/video.mp4";

function VideoPlayer() {
  const videoRef = useRef(null);

  const startVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const stopVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div className="card">
      <h2>Video Player</h2>

      <video ref={videoRef} className="video-box" width="100%">
        <source src={videoFile} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="button-row">
        <button onClick={startVideo}>Start</button>
        <button onClick={stopVideo}>Stop</button>
      </div>
    </div>
  );
}

export default VideoPlayer;