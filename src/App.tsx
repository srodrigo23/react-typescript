
import { useAtom } from 'jotai'
import './App.css'
import { useStore } from './hooks/store'
import { animeAtom } from './util/atom'

function App() {
  
  const { count, inc } = useStore() //zustand state

  const[anime, setAnime] = useAtom(animeAtom)


  return (
    <>
      <div>
        <span>{count}</span>
        <button onClick={inc}>one up</button>
      </div>
      {
      /**
      Jotai implementation
       */

      }
      <div>
        <ul>
        {anime.map((item) => (
          <li key={item.title}>{item.title}</li>
        ))}
      </ul>
      <button onClick={() => {
        setAnime((anime) => [
          ...anime,
          {
            title: 'Cowboy Bebop',
            year: 1998,
            watched: false
          }
        ])
      }}>
        Add Cowboy Bebop
      </button>
        

      </div>

    </>
  )
}

export default App
