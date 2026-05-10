import Timer from "./components/Timer";
import HoverZoomImage from "./components/HoverZoomImage";
import VideoPlayer from "./components/VideoPlayer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="title">useRef Practice Project</h1>

      <div className="grid">
        <Timer />
        <HoverZoomImage />
        <VideoPlayer />
      </div>
    </div>
  );
}

export default App;