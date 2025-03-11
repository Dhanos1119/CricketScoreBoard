/* eslint-disable no-unused-vars */
import React from "react";
import { Routes, Route } from "react-router-dom"; // ✅ No need for BrowserRouter here
import Navbar from "./components/Navbar";
import LiveScore from "./LiveScore/LiveScoreAdd";
import ResultAdd from "./ResultsAdd/ResultsAdd";
import UpcomingMatches from "./Upcomingmatches/Upcomingmatches"
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar /> {/* ✅ No Router here */}
      <div className="container">
        <Routes>
          <Route path="/" element={<h1>Welcome to Cricket Admin</h1>} />
          <Route path="/livescore" element={<LiveScore />} />
          <Route path="/results" element={<ResultAdd />} />
          <Route path="/upcomingmatches" element={<UpcomingMatches />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </div>
    </>
  );
};

export default App;
