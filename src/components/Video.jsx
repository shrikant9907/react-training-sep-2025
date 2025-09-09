import VideoContent from "./VideoContent"
import VideoThumbnail from "./VideoThumbnail"

function Video() {
  return (
    <>
      <div className="video-card">
        <VideoThumbnail />
        <VideoContent />
      </div>
    </>
  )
}

export default Video
