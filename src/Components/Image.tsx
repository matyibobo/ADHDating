import React, { useState, useEffect } from 'react'
import ThreephaseButton from './ThreephaseButton'
import Timer from './Timer'

const Image = () => {
  const options = ["left", "right", "meh"];
  const [index, setIndex] = useState<number>(0);
  const [asd, setAsd] = useState("");
  const [startTimer, setStartTimer] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const handleClick = () => {
    setIndex(prev => (prev === options.length - 1 ? 0 : prev + 1));
  }
const loadImages = () => {
  fetch("kepek.json")
    .then(res => res.json())
    .then((data: string[]) => {
      data.forEach((img) => {
        setImages(prev => [...prev, img]);
      });
    });
};
  const genImage= () => {
      images?.forEach(data=>setAsd(data))
      setStartTimer(true)

  }
  // első kép betöltése
  useEffect(() => {
      loadImages()
      console.log(images)

  }, [])

  const handleTimerFinish = () => {
    setStartTimer(false)

  }

  return (
    <div
      style={{
        width: "400px",
        height: "800px",
        padding: "350px 0px 0px 0px",
        margin: "auto",
        backgroundImage: `url(${asd})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover'
      }}
    >
      <Timer 
        canStart={startTimer}
        value={options[index]}
        onFinish={handleTimerFinish}
      />

      <ThreephaseButton 
        label={options[index]} 
        onClick={handleClick} 
      />
    </div>
  )
}

export default Image