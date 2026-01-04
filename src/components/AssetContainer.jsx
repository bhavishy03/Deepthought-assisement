import React from 'react'

function AssetContainer({ asset }) {

  return (
  
    <div className='h-100 w-[25%] rounded-2xl border border-gray-200 shadow-xl p-'>
        <div className=' flex bg-black h-8 w-full rounded-t-2xl items-center justify-center' >
         <h1 className='text-amber-50'>{asset.asset_title}</h1>
        </div>
        <div className='p-6'>
        <p>{asset.asset_description}</p>

          {asset.asset_content_type === "video" ? (
        <iframe
          src={asset.asset_content}
          title={asset.asset_title}
          width="100%"
          height="220"
        />
      ) : (
        <p>This is an input</p>
      )}
        
        </div>
    </div>
  )
}

export default AssetContainer