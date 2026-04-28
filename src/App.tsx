import { useState, useEffect } from 'react'

import './App.css'
import { createClient } from 'contentful'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'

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
   <div>
      {data?.items.map((item) => (
      <div key={item.sys.id}>
        <h2>{item.fields.titel}</h2>
        {item.fields.image && (
          <img src={'https:' + item.fields.image.fields.file.url} />
          
      
        )}
        <p>
          {item.fields.description && documentToReactComponents(item.fields.description)} 
        </p>
         
          

        
      </div>
  
    ))}
    </div>




    
   
     
    </>
  )
}

export default App
