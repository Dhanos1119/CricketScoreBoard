/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";
import "./ResultsAdd.css";

const ResultAdd= () => {
  const [matchData, setMatchData] = useState({
    team1: "",
    team2: "",
    team1logo: null,
    team2logo: null,
    matchType: "",
    date:"",
    startTime: "",
    venue: "",
    tossWinner: "",
    tossDecision: "",
    matchWinner: "",
    team1score: { runs: "", wickets: "" },
    team2score: { runs: "", wickets: "" },
    team1players: [],
    team2players: [],
    team1bowlers: [],
    team2bowlers: [],
    commentary: [""], 
    team1XI: [""], 
    team2XI: [""],
    rules:[""],
  });

  // Handle Text Inputs
  const handleChange = (e) => {
    setMatchData({ ...matchData, [e.target.name]: e.target.value });
  };

  // Handle File Inputs (Logos)
  const handleFileChange = (e) => {
    setMatchData({ ...matchData, [e.target.name]: e.target.files[0] });
  };

  // Handle Team Score Input
  const handleScoreChange = (team, field, value) => {
    setMatchData({ ...matchData, [team]: { ...matchData[team], [field]: value } });
  };

  // Handle Playing XI Input
  const handleXIChange = (team, index, value) => {
    const updatedXI = [...matchData[team]];
    updatedXI[index] = value;
    setMatchData({ ...matchData, [team]: updatedXI });
  };

  const handleAddXI = (team) => {
    setMatchData({ ...matchData, [team]: [...matchData[team], ""] });
  };

  // Handle Commentary Input
  const handleCommentaryChange = (index, value) => {
    const updatedComments = [...matchData.commentary];
    updatedComments[index] = value;
    setMatchData({ ...matchData, commentary: updatedComments });
  };

  const handleAddCommentary = () => {
    setMatchData({ ...matchData, commentary: [...matchData.commentary, ""] });
  };

    // Handle Rules Input
  const handleRulesChange =(index, value) =>{
     const updatesRules = [...matchData.rules];
     updatesRules[index]=value;
     setMatchData({...matchData,rules:updatesRules});
  };

  const handleAddRules =() => {
  setMatchData({...matchData,rules:[...matchData.rules,""]});
  };
  // Handle Player Input (Batting Stats)
  const handlePlayerChange = (team, index, field, value) => {
    const updatedPlayers = [...matchData[team]];
    updatedPlayers[index][field] = value;
    setMatchData({ ...matchData, [team]: updatedPlayers });
  };

  // Handle Bowler Input (Bowling Stats)
  const handleBowlerChange = (team, index, field, value) => {
    const updatedBowlers = [...matchData[team]];
    updatedBowlers[index][field] = value;
    setMatchData({ ...matchData, [team]: updatedBowlers });
  };

  // Add Players & Bowlers Dynamically
  const handleAddPlayer = (team) => {
    setMatchData({
      ...matchData,
      [team]: [...matchData[team], { name: "", runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 }],
    });
  };

  const handleAddBowler = (team) => {
    setMatchData({
      ...matchData,
      [team]: [...matchData[team], { name: "", overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 }],
    });
  };


  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.keys(matchData).forEach((key) => {
      if (key === "team1logo" || key === "team2logo") {
        if (matchData[key]) {
          formData.append(key, matchData[key]); // ✅ Append only if file exists
        }
      } else if (Array.isArray(matchData[key])) {
        formData.append(key, JSON.stringify(matchData[key])); // ✅ Convert arrays to JSON
      } else if (typeof matchData[key] === "object") {
        formData.append(key, JSON.stringify(matchData[key])); // ✅ Convert objects to JSON
      } else {
        formData.append(key, matchData[key]);
      }
    });

    try {
      const response = await axios.post("http://localhost:4000/api/score/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(response.data.message);
    } catch (error) {
      console.error("Error adding match:", error);
      alert("Error adding match");
    }
  };

  return (
    <div className="admin-form-container">
      <p className="finshed-matches">Add Finshed Match Details</p>
      <p>*********************************************************************************************</p>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="input-group">
          <label>Team 1 Name</label>
          <input type="text" name="team1" value={matchData.team1} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Team 1 Logo (.png formate only)</label>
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
          <label >Date</label>
          <input type="date" name="date" value={matchData.date} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Start Time</label>
          <input type="time" name="startTime" value={matchData.startTime} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Venue</label>
          <input type="text" name="venue" value={matchData.venue} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Toss Winner</label>
          <input type="text" name="tossWinner" value={matchData.tossWinner} onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label>Team 1 Score</label>
          <input type="number" placeholder="Runs" value={matchData.team1score.runs} onChange={(e) => handleScoreChange("team1score", "runs", e.target.value)} required />
          <input type="number" placeholder="Wickets" value={matchData.team1score.wickets} onChange={(e) => handleScoreChange("team1score", "wickets", e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Team 2 Score</label>
          <input type="number" placeholder="Runs" value={matchData.team2score.runs} onChange={(e) => handleScoreChange("team2score", "runs", e.target.value)} required />
          <input type="number" placeholder="Wickets" value={matchData.team2score.wickets} onChange={(e) => handleScoreChange("team2score", "wickets", e.target.value)} required />
        </div>

        <h3>Team 1 Players (Batting)</h3>
        {matchData.team1players.map((player, index) => (
          <div className="input-group" key={index}>
            <h3>Player name</h3>
            <input type="text" placeholder="Player Name" value={player.name} onChange={(e) => handlePlayerChange("team1players", index, "name", e.target.value)} />
            <h3>Runs</h3>
            <input type="number" placeholder="Runs" value={player.runs} onChange={(e) => handlePlayerChange("team1players", index, "runs", e.target.value)} />
            <h3>Balls</h3>
            <input type="number" placeholder="Balls" value={player.balls} onChange={(e) => handlePlayerChange("team1players", index, "balls", e.target.value)} />
          </div>
        ))}
        <button type="button" onClick={() => handleAddPlayer("team1players")}>+ Add Player</button>

        <h3>Team 1 Bowlers</h3>
        {matchData.team1bowlers.map((bowler, index) => (
          <div className="input-group" key={index}>
            <h3>Bowler name</h3>
            <input type="text" placeholder="Bowler Name" value={bowler.name} onChange={(e) => handleBowlerChange("team1bowlers", index, "name", e.target.value)} />
            <h3>Overs</h3>
            <input type="number" placeholder="Overs" value={bowler.overs} onChange={(e) => handleBowlerChange("team1bowlers", index, "overs", e.target.value)} />
            <h3>Wicket</h3>
            <input type="number" placeholder="Wickets" value={bowler.wickets} onChange={(e) => handleBowlerChange("team1bowlers", index, "wickets", e.target.value)} />
          </div>
        ))}
        <button type="button" onClick={() => handleAddBowler("team1bowlers")}>+ Add Bowler</button>


        <div className="input-group">
          <label>Playing XI (Team 1)</label>
          {matchData.team1XI.map((player, index) => (
            <input key={index} type="text" value={player} onChange={(e) => handleXIChange("team1XI", index, e.target.value)} />
          ))}
          <button type="button" onClick={() => handleAddXI("team1XI")}>+ Add Player</button>
        </div>

        <div className="input-group">
          <label>Playing XI (Team 2)</label>
          {matchData.team2XI.map((player, index) => (
            <input key={index} type="text" value={player} onChange={(e) => handleXIChange("team2XI", index, e.target.value)} />
          ))}
          <button type="button" onClick={() => handleAddXI("team2XI")}>+ Add Player</button>
        </div>

        <div className="input-group">
          <label>Commentary</label>
          {matchData.commentary.map((comment, index) => (
            <input key={index} type="text" value={comment} onChange={(e) => handleCommentaryChange(index, e.target.value)} />
          ))}
          <button type="button" onClick={handleAddCommentary}>+ Add Commentary</button>
        </div>

        <div className="input-group">
          <label>Rules</label>
          {matchData.rules.map((comment,index)=>(
            <input key = {index} type="text" value={comment} onChange={(e)=>handleRulesChange(index,e.target.value)} />
          ))}
          <button type ="button" onClick={handleAddRules}>+Add Rules</button>
        </div>

        <button type="submit" className="submit-btn">Add Match</button>
      </form>
    </div>
  );
};

export default ResultAdd;
