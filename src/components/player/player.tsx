import Track_script from '../track-list/track_list'
import "./player.css"
import back_track from '../../assets/back_track.svg'
import standart_layer from "../../assets/standart_layer.jpg"
import next_track from "../../assets/next_track.svg"
import play_pause from "../../assets/play_pause.svg"

export const Player = () => {
  return (
    <div className="player">
      <div className="player-elem">

        <div className="display">
          <img src={standart_layer} alt="" />
          <p>Название трека - исполнитель</p>
        </div>
        
        <div className="track-settings">

            <button className="sholder-button">
              <img src={back_track} alt="back_track" />
            </button>

            <button className="central-button">
              <img src={play_pause} alt="play_pause" />
            </button>

            <button className="sholder-button">
              <img src={next_track} alt="next_track" />
            </button>
        </div>
      </div>
    </div>
  )
}

export default Player