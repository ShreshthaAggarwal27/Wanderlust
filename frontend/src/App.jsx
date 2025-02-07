import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import LoginSignup from "./pages/LoginSignup";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<LoginSignup />} />
    </Routes>
  );
}

export default App;
