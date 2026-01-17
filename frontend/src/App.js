import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./сomponents/Login";
import Profile from "./сomponents/Profile";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={
          token ? <Profile /> : <Navigate to="/login" />
        } />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;