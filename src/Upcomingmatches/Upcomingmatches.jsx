/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";
import "./UpcomingMatches.css";  

const Upcomingmatches = () => {
  const [matchData, setMatchData] = useState({
    team1: "",
    team2: "",
    matchType: "",
    date: "",
    time: "",
    venue: "",
    playingXI: {
      team1: [""], // Default at least one input field for team1
      team2: [""], // Default at least one input field for team2
    },
    team1logo: null,
    team2logo: null,
  });

  // Handle Text Inputs
  const handleChange = (e) => {
    setMatchData({ ...matchData, [e.target.name]: e.target.value });
  };

  // Handle File Inputs (Logos)
  const handleFileChange = (e) => {
    setMatchData({ ...matchData, [e.target.name]: e.target.files[0] });
  };

  // Handle Playing XI Input
  const handleXIChange = (team, index, value) => {
    const updatedXI = [...matchData.playingXI[team]];
    updatedXI[index] = value;
    setMatchData({ ...matchData, playingXI: { ...matchData.playingXI, [team]: updatedXI } });
  };

  const handleAddXI = (team) => {
    setMatchData({
      ...matchData,
      playingXI: { ...matchData.playingXI, [team]: [...matchData.playingXI[team], ""] },
    });
  };

  // When you prepare the data for submission, ensure `team1XI` and `team2XI` are arrays.
const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();

  Object.keys(matchData).forEach((key) => {
    if (key === "team1logo" || key === "team2logo") {
      if (matchData[key]) {
        formData.append(key, matchData[key]);
      }
    } else if (key === "playingXI") {
      formData.append("team1XI", JSON.stringify(matchData.playingXI.team1)); 
      formData.append("team2XI", JSON.stringify(matchData.playingXI.team2)); 
    } else if (Array.isArray(matchData[key])) {
      formData.append(key, JSON.stringify(matchData[key]));
    } else if (typeof matchData[key] === "object") {
      formData.append(key, JSON.stringify(matchData[key]));
    } else {
      formData.append(key, matchData[key]);
    }
  });

  try {
    const response = await axios.post("http://localhost:4000/api/upcoming/add", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    alert(response.data.message);
  } catch (error) {
    console.error("Error adding upcoming match:", error);
    alert("Error adding upcoming match");
  }
};

  return (
    <div className="admin-form-container">
      <h1 className='title'>Add Upcoming Match</h1>
      <p>*********************************************************************************************</p>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        

        <div className="input-group">
          <label>Team 1 Name</label>
          <input type="text" name="team1" value={matchData.team1} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Team 1 Logo (.png formate only) </label>
          <input type="file" name="team1logo" accept="image/*" onChange={handleFileChange} />
        </div>

        <div className="input-group">
          <label>Team 2 Name</label>
          <input type="text" name="team2" value={matchData.team2} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Team 2 Logo (.png formate only) </label>
          <input type="file" name="team2logo" accept="image/*" onChange={handleFileChange} />
        </div>

        <div className="input-group">
          <label>Match Type</label>
          <input type="text" name="matchType" value={matchData.matchType} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Match Date</label>
          <input type="date" name="date" value={matchData.date} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Match Time</label>
          <input type="time" name="time" value={matchData.time} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Venue</label>
          <input type="text" name="venue" value={matchData.venue} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Playing XI (Team 1)</label>
          {matchData.playingXI.team1.map((player, index) => (
            <input
              key={index}
              type="text"
              value={player}
              onChange={(e) => handleXIChange("team1", index, e.target.value)}
            />
          ))}
          <button type="button" onClick={() => handleAddXI("team1")}>+ Add Player</button>
        </div>

        <div className="input-group">
          <label>Playing XI (Team 2)</label>
          {matchData.playingXI.team2.map((player, index) => (
            <input
              key={index}
              type="text"
              value={player}
              onChange={(e) => handleXIChange("team2", index, e.target.value)}
            />
          ))}
          <button type="button" onClick={() => handleAddXI("team2")}>+ Add Player</button>
        </div>

        <button type="submit" className="submit-btn">Add Match</button>
      </form>
    </div>
  );
};

export default Upcomingmatches;
