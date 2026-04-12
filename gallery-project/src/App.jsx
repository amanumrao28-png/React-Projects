import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Card from './components/Card'
const App = () => {
    const [userData, setUserData] = React.useState([])
    const [index, setIndex] = React.useState(1)
    
    const getData = async()=>{
        const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
        setUserData(response.data)
    }
    useEffect(function(){
        getData()
    }, [index])
    let printuserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 font-semibold '>Loading...</h3>
    if(userData.length>0){
       printuserData= userData.map(function(elem, index){
        return <div key={index}>
            <Card elem={elem}/>
        </div>
       })
  return (
    <div className='bg-black p-4 h-screen overflow-auto text-white'>
        <div className='flex flex-wrap p-2 gap-4 h-[82%]'>
            {printuserData}
        </div>
        <div className='flex justify-center gap-6 items-center p-4'>
            <button className='bg-yellow-600 text-sm font-semibold rounded px-4 py-2 pointer-cursor active:scale-95'
            onClick={()=>{
                if(index >1){
                    setUserData([])
                    setIndex(index-1)
                }
            }}>
                Prev
            </button>
            <h1>Pages{index}</h1>
            <button className='bg-yellow-600 text-sm font-semibold rounded px-4 py-2 pointer-cursor active:scale-95' 
            onClick={()=>{
                setUserData([])
                setIndex(index+1)
            }}>
                next
            </button>
        </div>
    </div>
  )
}}

export default App