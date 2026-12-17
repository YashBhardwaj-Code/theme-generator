import { useState } from 'react';

export default function App() {
  // Get a set of randomised values of red, green, and blue (0 - 256) to form a random colour
  function getRGB() {
    const r = Math.floor(Math.random() * 257);
    const g = Math.floor(Math.random() * 257);
    const b = Math.floor(Math.random() * 257);
    return `rgb(${r}, ${g}, ${b})`;
  }

  const [colour, setColour] = useState([getRGB(), getRGB(), getRGB(), getRGB()]);

  function randomRGB() {
    setColour(() => [getRGB(), getRGB(), getRGB(), getRGB()]);
  }

  // UI for the website, returned for JSX to render it in main.jsx
  return (
    <div className="flex flex-col items-center size-full gap-4">
      <h1 className="font-inter text-4xl pt-2 font-semibold">Colour Theme Generator</h1>
      <button onClick={randomRGB} className='bg-yellow-500 text-white font-inter font-bold cursor-pointer hover:opacity-80 p-1 rounded-lg transition-opacity duration-150 active:opacity-70'>Randomise Colours</button>
      <div className="grid grid-cols-4 gap-5 mb-10 h-[85vh] w-[95vw] mx-auto">
        {
          colour.map((colour, index) => (
            <div onClick={() => setColour([colour, getRGB(), getRGB(), getRGB()])} style={{backgroundColor: colour}} key={index} className="h-full rounded-3xl cursor-pointer"></div>
          ))
        }
      </div>
    </div>
  )
}