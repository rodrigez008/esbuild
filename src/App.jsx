import React from "react"
import logo from "./assets/logo.svg"
import s from "./index.module.scss"

export const App = () => {
  console.log(s)
  return (
    <h1>
      <img src={logo} alt="" />
      11Hello, world1!<span className="container">Second2</span>
    </h1>
  )
}
