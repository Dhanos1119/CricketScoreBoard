/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import './LiveScore.css';
import io from 'socket.io-client';

const socket = io.connect('http://localhost:5020');

const LiveScoreAdd = () => {
    const [matchData, setMatchData] = useState({
        id: '1',
        team1: '',
        team2: '',
        score: '000/0',
        status: 'LIVE',
        matchType: '',
        currentBattingTeam: '',
        currentBowlingTeam: '',
        players: [
            { name: "Player 1", runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 },
            { name: "Player 2", runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 },
        ],
        bowlers: [
            { name: "Bowler 1", overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
            { name: "Bowler 2", overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
        ],
        commentary: [],
        venue: 'Stadium Y',
        startTime: '0:00 PM',
        tossWinner: '',
        playingXI: {
            team1: ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5"],
            team2: ["Player A", "Player B", "Player C", "Player D", "Player E"],
        },
        rules: []  // New field for storing match rules
    });

    const handleInputChange = (field, value) => {
        setMatchData({ ...matchData, [field]: value });
    };

    const handlePlayerChange = (index, key, value) => {
        const updatedPlayers = [...matchData.players];
        updatedPlayers[index][key] = value;
        setMatchData({ ...matchData, players: updatedPlayers });
    };

    const handleBowlerChange = (index, key, value) => {
        const updatedBowlers = [...matchData.bowlers];
        updatedBowlers[index][key] = value;
        setMatchData({ ...matchData, bowlers: updatedBowlers });
    };

    const handleCommentaryChange = (index, value) => {
        const updatedCommentary = [...matchData.commentary];
        updatedCommentary[index] = value;
        setMatchData({ ...matchData, commentary: updatedCommentary });
    };

    const handleXIChange = (team, index, value) => {
        const updatedPlayingXI = { ...matchData.playingXI };
        updatedPlayingXI[team][index] = value;
        setMatchData({ ...matchData, playingXI: updatedPlayingXI });
    };

    const handleRuleChange = (index, value) => {
        const updatedRules = [...matchData.rules];
        updatedRules[index] = value;
        setMatchData({ ...matchData, rules: updatedRules });
    };

    const handleAddPlayer = () => {
        const newPlayer = { name: '', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 };
        setMatchData({ ...matchData, players: [...matchData.players, newPlayer] });
    };

    const handleAddBowler = () => {
        const newBowler = { name: '', overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 };
        setMatchData({ ...matchData, bowlers: [...matchData.bowlers, newBowler] });
    };

    const handleAddCommentary = () => {
        setMatchData({ ...matchData, commentary: [...matchData.commentary, ''] });
    };

    const handleAddXI = (team) => {
        const updatedXI = { ...matchData.playingXI };
        updatedXI[team] = [...updatedXI[team], ''];
        setMatchData({ ...matchData, playingXI: updatedXI });
    };

    const handleAddRule = () => {
        setMatchData({ ...matchData, rules: [...matchData.rules, ''] });
    };
    const handleImageUpload = (team, event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                // Update the team logo URL
                setMatchData({ ...matchData, [team]: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };
    const handleUpdateMatch = () => {
        socket.emit('scoreUpdate', matchData);
    };

    return (
        <div>
             <p className='LiveScore'>Live Score Borad Entry</p>
             <p>*********************************************************************************************</p>
             <p className='ID'>
                 <h3>ID: (When you log in, a random number is assigned as your ID.) </h3>
                 <h3> Don’t forget that the number will first show your ID,</h3> 
                 Because sometimes on page refresh, that number may change.
            </p>

            <input className='id'
                type="text"
                placeholder="Match ID"
                value={matchData.id}
                onChange={(e) => handleInputChange('id', e.target.value)}
            />

            <label className='Team1'>
                Team 1
            </label>
            <input className='team1'
                type="text"
                placeholder="Team 1"
                value={matchData.team1}
                onChange={(e) => handleInputChange('team1', e.target.value)}
            />

            <label className='Logo1'>Team 1 Logo (.png formate only)</label>
            <input
                type="file"
                onChange={(e) => handleImageUpload('logo1', e)}
            />
            {matchData.logo1 && <img src={matchData.logo1} alt="Team 1 Logo" width="100" height="100" />}
            
            <label className='Team2'>
                Team 2
            </label>
            <input className='team2'
                type="text"
                placeholder="Team 2"
                value={matchData.team2}
                onChange={(e) => handleInputChange('team2', e.target.value)}
            />
        
            <label className='Logo2'>Team 2 Logo (.png formate only)</label>
            <input
                type="file"
                onChange={(e) => handleImageUpload('logo2', e)}
            />
            {matchData.logo2 && <img src={matchData.logo2} alt="Team 2 Logo" width="100" height="100" />}

            <label className='Score'>
                Score
            </label>
            <input className='score'
                type="text"
                placeholder="Score"
                value={matchData.score}
                onChange={(e) => handleInputChange('score', e.target.value)}
            />

            <label className='Status'>
                Status (Donot change)
            </label>
            <input className='status'
                type="text"
                placeholder="Status"
                value={matchData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
            />

            <label className='MatchType'>
                Match Type
            </label>
            <input className='matchType'
                type="text"
                placeholder="Match Type"
                value={matchData.matchType}
                onChange={(e) => handleInputChange('matchType', e.target.value)}
            />

            <label className='CurrentBattingTeam'>
                Current Batting Team
            </label>
            <input className='currentBattingTeam'
                type="text"
                placeholder="Current Batting Team"
                value={matchData.currentBattingTeam}
                onChange={(e) => handleInputChange('currentBattingTeam', e.target.value)}
            />

            <label className='CurrentBowlingTeam'>
                Current Bowling Team
            </label>
            <input className='currentBowlingTeam'
                type="text"
                placeholder="Current Bowling Team"
                value={matchData.currentBowlingTeam}
                onChange={(e) => handleInputChange('currentBowlingTeam', e.target.value)}
            />

            <label className='Venue'>
                Venue
            </label>
            <input className='venue'
                type="text"
                placeholder="Venue"
                value={matchData.venue}
                onChange={(e) => handleInputChange('venue', e.target.value)}
            />

            <label className='StartTime'>
                Start Time
            </label>
            <input className='startTime'
                type="time"
                placeholder="Start Time"
                value={matchData.startTime}
                onChange={(e) => handleInputChange('startTime', e.target.value)}
            />

            <label className='TossWinner'>
                Toss Winner
            </label>
            <input className='tossWinner'
                type="text"
                placeholder="Toss Winner"
                value={matchData.tossWinner}
                onChange={(e) => handleInputChange('tossWinner', e.target.value)}
            />

            <label>Players</label>
            {matchData.players.map((player, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Name"
                        value={player.name}
                        onChange={(e) => handlePlayerChange(index, 'name', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Runs"
                        value={player.runs}
                        onChange={(e) => handlePlayerChange(index, 'runs', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Balls"
                        value={player.balls}
                        onChange={(e) => handlePlayerChange(index, 'balls', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Fours"
                        value={player.fours}
                        onChange={(e) => handlePlayerChange(index, 'fours', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Sixes"
                        value={player.sixes}
                        onChange={(e) => handlePlayerChange(index, 'sixes', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Strike Rate"
                        value={player.strikeRate}
                        onChange={(e) => handlePlayerChange(index, 'strikeRate', e.target.value)}
                    />
                </div>
            ))}
            <button onClick={handleAddPlayer}>Add Player</button>

            <label>Bowlers</label>
            {matchData.bowlers.map((bowler, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Name"
                        value={bowler.name}
                        onChange={(e) => handleBowlerChange(index, 'name', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Overs"
                        value={bowler.overs}
                        onChange={(e) => handleBowlerChange(index, 'overs', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Maidens"
                        value={bowler.maidens}
                        onChange={(e) => handleBowlerChange(index, 'maidens', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Runs"
                        value={bowler.runs}
                        onChange={(e) => handleBowlerChange(index, 'runs', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Wickets"
                        value={bowler.wickets}
                        onChange={(e) => handleBowlerChange(index, 'wickets', e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Economy"
                        value={bowler.economy}
                        onChange={(e) => handleBowlerChange(index, 'economy', e.target.value)}
                    />
                </div>
            ))}
            <button onClick={handleAddBowler}>Add Bowler</button>

            <label>Commentary</label>
            {matchData.commentary.map((comment, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Commentary"
                        value={comment}
                        onChange={(e) => handleCommentaryChange(index, e.target.value)}
                    />
                </div>
            ))}
            <button onClick={handleAddCommentary}>Add Commentary</button>

            <label>Match Rules</label>
            {matchData.rules.map((rule, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Rule"
                        value={rule}
                        onChange={(e) => handleRuleChange(index, e.target.value)}
                    />
                </div>
            ))}
            <button onClick={handleAddRule}>Add Rule</button>

            <label>Playing XI</label>
            <label>Team 1</label>
            {matchData.playingXI.team1.map((player, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Player"
                        value={player}
                        onChange={(e) => handleXIChange('team1', index, e.target.value)}
                    />
                </div>
            ))}
            <button onClick={() => handleAddXI('team1')}>Add Player to Team 1</button>

            <label>Team 2</label>
            {matchData.playingXI.team2.map((player, index) => (
                <div key={index}>
                    <input
                        type="text"
                        placeholder="Player"
                        value={player}
                        onChange={(e) => handleXIChange('team2', index, e.target.value)}
                    />
                </div>
            ))}
            <button onClick={() => handleAddXI('team2')}>Add Player to Team 2</button>

            <button onClick={handleUpdateMatch}>Update Match</button>
        </div>
    );
};

export default LiveScoreAdd;
