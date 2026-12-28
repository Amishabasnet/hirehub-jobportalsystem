
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs/Jobs";
import JobsDetails from "./pages/JobsDetails/JobsDetails";
import SavedJobs from "./pages/SavedJobs/SavedJobs";
import About from "./pages/About/About";
import Companies from "./pages/Companies/Companies";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/jobs/:id" element={<JobsDetails />} />

        <Route path="/saved-jobs" element={<SavedJobs />}/>

        <Route path="/about" element={<About />}/>

        <Route path="/companies" element={<Companies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
