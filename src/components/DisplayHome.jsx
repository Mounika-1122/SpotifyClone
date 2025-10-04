import React from "react";
import Navbar from "./Navbar";
import { albumsData } from "../assets/assets.js";
import AlbumItem from "./AlbumItem";
import { songsData } from "../assets/assets.js";
import SongItem from "./SongItem.jsx";
const DisplayHome = () => {
  return (
    <>
      <Navbar />
      <div className="mb-4 ">
        <h1 className="my-5 font-bold text-2xl">Featured Charts</h1>
        <div className="flex overflow-auto ">
          {/* It loops through each album in albumsData and for every album, it creates one <AlbumItem /> card.
      it get passed to AlbumItem.jsx through props */}
          {albumsData.map((item, index) => (
            <AlbumItem
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>
      <div className="mb-4 ">
        <h1 className="my-5 font-bold text-2xl">Today's biggest hits</h1>
        <div className="flex overflow-auto ">
            {songsData.map((item,index)=>(<SongItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image} />))}
        </div>
      </div>
    </>
  );
};

export default DisplayHome;
