
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs/Jobs";
import JobsDetails from "./pages/JobsDetails/JobsDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/jobs/:id" element={<JobsDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
