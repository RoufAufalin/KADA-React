import React, { useState } from "react"
import NavBar from "./NavBar"
import { setStateName } from "../stores/reducer/counter"
import { useSelector, useDispatch } from "react-redux"

const MyComponent = (props) => {
  return (
    <div>
      <NavBar></NavBar>

      <h1>{props.name} </h1>
      <TextInput></TextInput>
    </div>
  )
}

function TextInput() {
  //   const [inputValue, setInputValue] = useState("")
  const name = useSelector((event) => event.counter.name)
  const dispatch = useDispatch()

  const handleChange = (event) => {
    dispatch(setStateName(event.target.value))
  }

  return (
    <div>
      <div className="form-box" style={{ display: "flex" }}>
        <label htmlFor="simple-input">Masukkan Nama Anda: </label>

        <input
          className="form-input"
          placeholder="type your name"
          value={name}
          onChange={handleChange}
        ></input>
        <button className="form-button" onClick={handleChange}>
          Submit
        </button>
      </div>

      <h1>Hai, {name}</h1>
    </div>
  )
}

export default MyComponent
