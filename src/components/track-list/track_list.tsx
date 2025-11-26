import React, { useState, useRef, useEffect } from "react";
import { useITunesSearch } from "../api/api";
import "./track_list.css";
import "./player.css";
import back_track from "../../assets/back_track.svg";
import standart_layer from "../../assets/standart_layer.jpg";
import next_track from "../../assets/next_track.svg";
import play_pause from "../../assets/play_pause.svg";
import volume_plus from '../../../public/volume-1(1).svg'
import volume_minus from '../../../public/volume-2(1).svg'

const Track_list: React.FC = () => {
  const [term, setTerm] = useState("Daft Punk");
  const { data, loading, error } = useITunesSearch(term, {
    media: "music",
    entity: "song",
    limit: 25,
  })

  

  const [currentIndex, setCurrentIndex] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [volume, setVolume] = useState(0.5); // громкость по умолчанию 50%


  const currentTrack = currentIndex !== null ? data?.[currentIndex] : null

  

  const increaseVolume = () => {
    if (!audioRef.current) return;

    const newVolume = Math.min(volume + 0.1, 1);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const decreaseVolume = () => {
    if (!audioRef.current) return;

    const newVolume = Math.max(volume - 0.1, 0);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };



  const togglePlay = () => {
    if (!audioRef.current) return;

    if (!currentTrack) return;

    if (audioRef.current.paused) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }

  const playTrack = (index: number) => {
    if (!audioRef.current) return;

    setCurrentIndex(index)
  }

  const nextTrack = () => {
    if (!data || data.length === 0) return;
    setCurrentIndex((prev) =>
      prev === null ? 0 : (prev + 1) % data.length
    );
  };

  const prevTrack = () => {
    if (!data || data.length === 0) return;
    setCurrentIndex((prev) =>
      prev === null ? 0 : (prev - 1 + data.length) % data.length
    );
  };
  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;

    audioRef.current.src = currentTrack.previewUrl ?? "";
    audioRef.current.play();
  }, [currentTrack]);


  return (
    <div className="content">
      <div className="player">
        <div className="player-elem">

          <div className="display">
            <img
              src={currentTrack?.artworkUrl100 || standart_layer}
              alt=""
            />
            <p>
              {currentTrack
                ? `${currentTrack.trackName} — ${currentTrack.artistName}`
                : "Трек не выбран"}
            </p>
          </div>

          <div className="track-settings">
            <div className="">
              <button className="sholder-button" onClick={increaseVolume}>
                <img src={volume_minus} alt="" />
              </button>
            </div>
            <div className="tracking-track">
              <button className="sholder-button" onClick={prevTrack}>
                <img src={back_track} alt="" />
              </button>

              <button className="central-button" onClick={togglePlay}>
                <img src={play_pause} alt="" />
              </button>

              <button className="sholder-button" onClick={nextTrack}>
                <img src={next_track} alt="" />
              </button> 
            </div>
            <div className="">
                <button className="sholder-button" onClick={decreaseVolume}>
                  <img src={volume_plus} alt="" />
                </button>
              </div>
          </div>
        </div>
      </div>
      <div className="track-list">
        <div className="menu">
          <p>Трек лист</p>
          <input
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Имя исполнителя"
          />
        </div>

        <audio ref={audioRef} />

        <div className="track-items">
          <ul>
            {data?.map((track, index) => (
              <div
                className={`track-item ${
                  currentIndex === index ? "active" : ""
                }`}
                key={track.trackId}
                onClick={() => playTrack(index)}
              >
                <img src={track.artworkUrl100} />

                <p className="track-name">{track.trackName}</p>
                <p className="time">
                  {Math.floor((track.trackTimeMillis ?? 0) / 60000)}:
                  {String(
                    Math.floor(((track.trackTimeMillis ?? 0) % 60000) / 1000)
                  ).padStart(2, "0")}
                </p>
              </div>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Track_list;
