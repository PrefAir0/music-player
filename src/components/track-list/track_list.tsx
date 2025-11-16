import React from 'react'
import './track_list.css'

const Track_list = () => {
  return (
    <div className='track-list'>
      <div className="menu">
        <p>Трек лист</p>
        <button >
          Выбор треков
        </button>
      </div>
      <div className="track-items">
        <ul>
          <li>
            <div className="">
            <img src="" alt="" />
            123
            </div>
            <div className="track-info">
              <p id='track-name'>asd</p>
              <p id='time'>sad</p>
            </div>
          </li>
          <li>
            <div className="">
            <img src="" alt="" />
            123
            </div>
            <div className="track-info">
              <p id='track-name'>asd</p>
              <p id='time'>sad</p>
            </div>
          </li>
          <li>
            <div className="">
            <img src="" alt="" />
            123
            </div>
            <div className="track-info">
              <p id='track-name'>asd</p>
              <p id='time'>sad</p>
            </div>
          </li>
          
        </ul>
      </div>
    </div>
  )
}

export default Track_list