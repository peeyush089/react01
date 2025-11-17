import React from 'react'
import Section1 from './component/section1/Section1'
import Section2 from './component/section2/Section2'


const App = () => {
  const cardData = [
  {
    id: 1,
    image: "https://i.pinimg.com/736x/a1/7a/05/a17a055c3c775072cbe86d31b1809e42.jpg",
    tag: "Innovator",
    description: "A passionate full-stack developer building scalable and efficient digital platforms for modern businesses."
  },
  {
    id: 2,
    image: "https://i.pinimg.com/1200x/e6/92/15/e692151bfc86c7d523697aa0dbd1a5d0.jpg",
    tag: "Leader",
    description: "A dedicated project manager leading cross-functional tech teams toward successful, high-impact product launches."
  },
  {
    id: 3,
    image: "https://i.pinimg.com/736x/74/60/ff/7460ff20f74b3a4ba3c521462b2d4074.jpg",
    tag: "Problem Solver",
    description: "A data scientist transforming complex datasets into meaningful insights that drive innovation and decision-making."
  },
  {
    id: 4,
    image: "https://i.pinimg.com/1200x/df/7a/4c/df7a4c9dadb9ee468a785e78c52c4161.jpg",
    tag: "Visionary",
    description: "A UI/UX designer crafting intuitive, accessible, and visually engaging user experiences for digital products."
  },
  {
    id: 5,
    image: "https://i.pinimg.com/736x/20/a0/1f/20a01f0bc17d2b5d3b2c5f240a69510b.jpg",
    tag: "Engineer",
    description: "A DevOps engineer optimizing cloud architecture and automating deployment pipelines for seamless performance."
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/6f/2e/13/6f2e13efa2bbdaf318967ece2314ee6f.jpg",
    tag: "Creator",
    description: "A mobile app developer specializing in cross-platform solutions that blend performance and elegant design."
  }
];


  return (
    <div>
      <Section1 user = {cardData}/>
      
      <Section2 />
    </div>
    
  )
}

export default App
