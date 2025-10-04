import React, { useEffect, useRef } from 'react'
import DisplayHome from './DisplayHome'
import { Routes, Route, useLocation } from "react-router-dom";
import DisplayAlbum from './DisplayAlbum';
import { albumsData } from '../assets/assets';

const Display = () => {

    const displayRef = useRef(); //useRef() creates a reference object.
    const location=useLocation(); //It gives you the current URL/location object.
    const isAlbum= location.pathname.includes("album"); // true if path has "album"

    // .split("/") splits a string into an array wherever it finds /.
    // "/album/12".split("/") 
    // Result: ["", "album", "12"]
    //.pop() removes and returns the last element of an array.
    const albumId= isAlbum ? location.pathname.split("/").pop() : "";// if true, gives id
    const bgColor= albumsData[Number(albumId)].bgColor;// will get that id's background color

    //useEffect runs after every render.
    useEffect(()=>{
        //check if we're in the album route
        if(isAlbum){
            // displayRef.current will eventually point to the <div> in your JSX.
            //This allows you to directly manipulate the DOM

            //If on an album page, it sets the background to a gradient from album color to dark
            displayRef.current.style.background=`linear-gradient(${bgColor},#121212)`
        }
        else{
            //If not on an album page, background is solid dark
            displayRef.current.style.background=`#121212`
        }
    })
  return (
    <div ref={displayRef} className='w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0'>
      <Routes>
        <Route path='/' element={<DisplayHome/>} />
        <Route path='/album/:id' element={<DisplayAlbum/>} />
      </Routes>
    </div>
  )
}

export default Display
