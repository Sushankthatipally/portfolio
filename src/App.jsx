import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ScrollPage from "./pages/ScrollPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ScrollPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
