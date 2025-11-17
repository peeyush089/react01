import React from 'react'
import { Bookmark } from 'lucide-react'

const App = () => {
  return (
    <div className='parent'>
      <div className="card">
        <div className="top">
         <img src='https://imgs.search.brave.com/bZ-lYSs5AZc6gHsaH6wLDsUjiWKN5s2auLRVQlw_6bM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzk0LzUxLzg5/LzM2MF9GXzI5NDUx/ODk0MF9GQmZ3Wncz/MEhuV0JWOXB6RHA2/RUV2OXUxODVKTDZY/US5qcGc' alt='placeholder' />
          <button>Save <Bookmark /></button>
        <div className="center">
          <h3>Amazon  <span>5 days ago</span></h3>
          <h2>Senior Developer UI/UX</h2>
          <div className='level'>
            <button>Part time</button>
            <span><button>Senior Level</button></span>
          </div>
          <div className="bottom">
           
            <h3>$120/hr</h3>
            <h4>Mumbai , India</h4>
             <button>Apply Now</button>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default App