import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useRef, useState } from "react"

const URL = "127.0.0.1:30000"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register/>}/>
      </Routes>
    </BrowserRouter>
  )
}

function Register() {
  const [error, setError] = useState(null)
  const email = useRef(null)
  const password = useRef(null)

  async function onRegister(e) {
    if (!email.current.value || !password.current.value) {
      setError("Empty value given")
      return
    }

    try {
      const response = fetch(URL + "/user/signup", {
        method: "POST",
        headers: {
          "content-type":"application/json"
        },
        body: JSON.stringify({
          email: email.current.value,
          password: password.current.value
        })
      })
    } catch (err) {
      return setError("Server unreachable")
    }
    

    
  }

  return (
    <div>
      <p>email</p>
      <input ref={email} type="text" />
      <p>password</p>
      <input ref={password} type="text" />
      {error && <Errorbox errortext={error}/>}
      <button onClick={onRegister}>Register</button>
    </div>
  )
} 

function Errorbox({errortext}) {
  return (
    <p>{errortext}</p>
  )
}

export default App
