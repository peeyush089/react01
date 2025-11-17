import React from 'react'


const App = () => {
  const setHandler = ( e)=>{
    e.preventDefault();
    console.log("form submitted")
  

  }
  
  return (
    <div>
      <form onSubmit ={(e) => 
      {
        setHandler(e)
      }}>
        <input type='text' placeholder=' Enter your name'></input>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App