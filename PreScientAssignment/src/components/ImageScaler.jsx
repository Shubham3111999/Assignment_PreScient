import { useState } from 'react'
import './ImageScaler.css'

function ImageScaler() {
  const [scale, setScale] = useState(1)

  const imageUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'

  return (
    <div className="image-scaler">
      <h2>Assignment 3</h2>
      <div className="image-container">
        <img
          src={imageUrl}
          alt="Scalable"
          className="scalable-image"
          style={{ transform: `scale(${scale})` }}
          onMouseEnter={() => setScale(1.5)}
          onMouseLeave={() => setScale(1)}
        />
      </div>
      <p className="info-text">Hover over the image to scale it by 1.5x</p>
    </div>
  )
}

export default ImageScaler
