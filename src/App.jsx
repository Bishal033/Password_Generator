import { useCallback, useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(7)
  const [num, setNum] = useState(false)
  const [char, setChar] = useState(false)
  const [upper, setUpper] = useState(false)
  const [password, setPassword] = useState('')

  // useRef hook
  const passwordRef = useRef(null)

  const generatePassword = useCallback(() => {
    // function logic to generate password
    let pass = ""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"

    if(num) str += "0123456789"
    if(char) str += "!@#$%^&*()"
    // if(upper) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    
    for (let i = 0; i < length; i++) {
      let char = str.charAt(Math.floor(Math.random() * str.length));
      pass += char; // corrected variable name here
      // pass = str.charAt(char)
    }
    setPassword(pass)

  },[length, num, char, setPassword])

  const copyPasswordToClipBoard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 9999) // For mobile devices
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    generatePassword()
  },[length,num,char,generatePassword])
  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-lg rounded-lg px-4 py-3 my-8 bg-gray-800 text-blue-500'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden bg-white mb-4'>
        <input 
        type="text"
        value={password}
        className='outline-none w-full py-1 px-3 rounded'
        placeholder='Password'
        readOnly
        ref={passwordRef}
          />
      <button 
      onClick={copyPasswordToClipBoard}
      className='bg-blue-500 hover:bg-orange-600 text-white px-4 py-1 rounded'>Copy</button>
      </div>

      <div className='flex text-sm justify-between items-center gap-x-2'>
      <div className='flex items-center gap-x-1'>
        <input
        type='range'
        min="7"
        max="50"
        value={length}
        className='cursor-pointer'
        onChange = {(e) => setLength(e.target.value)}
        />
        <label className='text-gray-300'>Length: {length}</label>
      </div>
      <div className='flex items-center gap-x-1'> 
        <input
        type='checkbox'
        defaultChecked={num}
        id='numInput'
        onChange={()=>
          {
            setNum((prev) => !prev)
          }}

        />
        <label htmlFor='numInput' className='text-gray-300'>Numbers</label>
      </div>
      <div className='flex items-center gap-x-1'> 
        <input
        type='checkbox'
        defaultChecked={char}
        id='charInput'
        onChange={()=>
          {
            setChar((prev) => !prev)
          }}

        />
        <label htmlFor='charInput' className='text-gray-300'>Characters</label>
      </div>
      {/* <div className='flex items-center gap-x-1'> 
        <input
        type='checkbox'
        defaultChecked={upper}
        id='upperInput'
        onChange={()=>
          {
            setUpper((prev) => !prev)
          }}

        />
        <label htmlFor='upperInput' className='text-gray-300'>Uppercase</label>
      </div> */}
      </div>

      </div>
    </>
  )
}

export default App
