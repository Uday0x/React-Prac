import React ,{ useState,useCallback,useEffect} from 'react'

const App = () => {


    const [length,setlength] = useState(8);
    const [number,setNumber] = useState(false)
    const [charAllowed,setCharAllowed] = useState(false)
    const [password,setPassword] = useState("")
    // useCallback is a React Hook that lets you cache a function definition between re-renders.



    const passowrdGeneartor = useCallback(()=>{
        let pass ="";
        let Str ="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
        

        if(number) Str+="0123456789";
        if(charAllowed) Str+="{}:'<>?";

        for(let i=0;i<length;i++){
            let index = Math.floor(Math.random()* Str.length + 1);

            pass += Str.charAt(index);
        }
        setPassword(pass)

    },[length,number,charAllowed,setPassword])


    useEffect(()=>{
      passowrdGeneartor()
    },[length,number,charAllowed,setPassword])
  
  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
      <h1 className='text-white text-center my-3'>Password generator</h1>
    <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
        type='text'
        value={password}
        placeholder='password'
        className="outline-none w-full py-1 px-3"
        readOnly
        />
        <button
        
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        >copy</button>
        
    </div>
    <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
      
      <input
      type='range'
      value={length}
      min={0}
      max={100}
      className='cursor-pointer'
      onChange={(e)=>{setlength(e.target.value)}}
      />
      <label>Length :{length}</label>
      </div>
      <div className="flex items-center gap-x-1">
      <input
          type="checkbox"
          defaultChecked={number}
          id="numberInput"
          onChange={() => {
              setNumber((prev) => !prev);
          }}
      />
      <label htmlFor="numberInput">Numbers</label>
      </div>
      <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
      </div>
    </div>
</div>
  )
}

export default App
