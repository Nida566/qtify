import { useEffect, useState } from "react";
import axios from "axios";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Carousel from "../Carousel/Carousel";
import Card from "../Card/Card";
import "./Songs.css";

function Songs() {
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selected, setSelected] = useState("all");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    axios
      .get("https://qtify-backend.labs.crio.do/songs")
      .then((res) => setSongs(res.data));

    axios
      .get("https://qtify-backend.labs.crio.do/genres")
      .then((res) => setGenres(res.data.data));
  }, []);

  const filteredSongs =
    selected === "all"
      ? songs
      : songs.filter((song) => song.genre?.key === selected);

  const renderCard = (song) => (
    <Card key={song.id} data={song} type="songs" />
  );

  return (
    <div className="section">
     
      <div className="header">
        <h2>Songs</h2>

        <button
          className="toggle"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Collapse" : "Show All"}
        </button>
      </div>

     
      <Tabs
        value={selected}
        onChange={(e, val) => setSelected(val)}
        textColor="inherit"
        indicatorColor="primary"
        className="tabs"
      >
        <Tab label="All" value="all" />
        {genres?.map((genre) => (
          <Tab
            key={genre.key}
            label={genre.label}
            value={genre.key}
          />
        ))}
      </Tabs>

   
      {showAll ? (
        <Carousel
          data={filteredSongs}
          renderCard={renderCard}
        />
      ) : (
        <div className="grid">
          {filteredSongs?.map(renderCard)}
        </div>
      )}
    </div>
  );
}

export default Songs;