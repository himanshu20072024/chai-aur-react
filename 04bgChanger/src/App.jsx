import {useState} from "react"

function App() {
  const [color, setColor] = useState("green");

  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-orange-300 px-4 py-2 rounded-xl">
          <button
          className="outline-none px-4 py-1 bg-red-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("red")}
          >Red</button>
          <button
          className="outline-none px-4 py-1 bg-green-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("green")}
          >Green</button>
          <button
          className="outline-none px-4 py-1 bg-yellow-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("yellow")}
          >Yellow</button>
          <button
          className="outline-none px-4 py-1 bg-blue-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("blue")}
          >Blue</button>
          <button
          className="outline-none px-4 py-1 bg-orange-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("orange")}
          >Orange</button>
          <button
          className="outline-none px-4 py-1 bg-purple-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("purple")}
          >Purple</button>
          <button
          className="outline-none px-4 py-1 bg-olive-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("olive")}
          >Olive</button>
          <button
          className="outline-none px-4 py-1 bg-pink-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("pink")}
          >Pink</button>
          <button
          className="outline-none px-4 py-1 bg-cyan-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("cyan")}
          >Cyan</button>
          <button
          className="outline-none px-4 py-1 bg-rose-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("#f43f5e")}
          >Rose</button>
          <button
          className="outline-none px-4 py-1 bg-fuchsia-500 rounded-full text-white shadow-lg"
          onClick={() => setColor("fuchsia")}
          >Fuchsia</button>
        </div>
      </div>
    </div>
  )
}

export default App
