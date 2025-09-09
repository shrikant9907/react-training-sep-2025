import Video from "./Video"

function VideoList() {

  const videoList = [1, 2, 3, 4, 6, 7];

  return (
    <>
      <div className="video-list">
        <h3>Video List</h3>
        <div className="vlist-items">
          {videoList.map(() => (<Video />))}
        </div>
      </div>
    </>
  )
}

export default VideoList
