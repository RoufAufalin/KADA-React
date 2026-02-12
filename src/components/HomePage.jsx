import React, { useState, useEffect } from "react"
import NavBar from "./NavBar"
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, setStateName } from "../stores/reducer/counter"

function HomePage() {
  const count = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()
  //   const [inputValue, setInputValue] = useState(0)

  return (
    <div>
      <NavBar></NavBar>
      <h1>Ini adalah aplikasi keren</h1>
      <h1>Counter Buat tes Redux : {count}</h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <br /> <br />
    </div>
  )
}

export default HomePage
