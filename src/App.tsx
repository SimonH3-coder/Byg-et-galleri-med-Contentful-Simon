import { useState, useEffect } from 'react'

import './App.css'
import { createClient } from 'contentful'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import owlteen from './assets/owlteen.jpg'

function App() {

  const [data, setData] = useState(null)



  useEffect (() => {

    const client = createClient({
    space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
    environment: import.meta.env.VITE_CONTENTFUL_ENVIRONMENT,
    accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
  })
    client
      .getEntries({content_type: 'blogpost'})
      .then((response) => {
        setData(response)
      })
      .catch((error) => {
        console.error('Error fetching data from Contentful:', error)
      })
  }, [])
  console.log(data);
  console.log('imageurl', data?.items[0]?.fields.image.fields.file.url);
  
  

  
  return (
    <>
    <header className="bg-blue-500 text-white text-3xl font-bold p-4 m-4 rounded-lg text-center gap-4">
      Sjove faktaer og informationer om ugler
        <img className="w-140 h-140 rounded-lg " src={owlteen} alt="Owlteen" />
    </header>
    
    
   <div className="bg-blue-500 text-white text-xl  p-4 m-4 rounded-lg grid grid-cols-3 gap-4">
      {data?.items.map((item) => (
      <div  key={item.sys.id}>
        <h2 >{item.fields.titel}</h2>
        {item.fields.image && (
          <img className="w-full h-auto rounded-lg"  src={'https:' + item.fields.image.fields.file.url} />
          
      
        )}
        <p className="text-white text-base mt-5 ">
          {item.fields.description && documentToReactComponents(item.fields.description)} 
        </p>
        
         
          

        
      </div>
      
  
    ))}
    <footer className="text-sm text-yellow-300 text-left">Simon H tlf: 12345678 email: @outlook.com</footer>
    </div>





    
   
     
    </>
  )
}

export default App
