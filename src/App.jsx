import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from './components/Button'

function App() {
  const [color1, setColor1] = useState('red')
  const [color2, setColor2] = useState('blue')

  const [comments, setComments] = useState([]);
  const [hidden, setHidden] = useState(false);
  

  return (
    <>
      <Button text='Fetch' color={color1} handleClick={() => {
        setColor1('blue');
        console.log("fetch clicked");

        fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
        .then((response) => response.json()) // Convert the raw response to JSON
        .then((data) => {
          console.log("Data successfully fetched:", data);
          setComments(data); // 3. Save the data to state
        })
        .catch((error) => console.error("Error fetching data:", error));

        }}></Button>
      <Button text='Hide' color={color2} handleClick={() => {
        setColor2('red');
        setHidden(true);
        
        }}></Button>

      {/* 4. Render the data on the screen */}
      {!hidden && <div style={{ marginTop: '20px' }}>
        <h3>Fetched Comments:</h3>
        <ul>
          {comments.map(comment => (
            <li key={comment.id}><strong>{comment.name}</strong>: {comment.body}</li>
          ))}
        </ul>
      </div> }
      
    </>
  )
}

export default App
