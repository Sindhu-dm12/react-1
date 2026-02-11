import React from 'react'

const App = () => {
  const name = 'John';
  const x = 10;
  const y = 20;
  


  return (
    <div>
    <div className='text-5xl'> App</div>
    <p>Hello {name}</p>
    <p> The sum of {x} and {y} is {x + y}</p>
</div>
  )
}
  
export default App
