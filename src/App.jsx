import React from 'react'
import data from './data/data.json'
import AssetContainer from './components/AssetContainer';

function App() {

   const task = data.tasks[0]

   
  return (
    <div className='flex gap-10 p-20'>

      {task.assets.map((asset)=>(
       <AssetContainer
        key={asset.asset_id}
        asset={asset}
       />
      ))}
     
      
    </div>
  )
}

export default App