import { BrowserRouter, Route,  Routes } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./routes/protectedRoute";


function App() {



  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/Dashboard" 
          element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />

        </Routes>
      </BrowserRouter>

      <ToastContainer />
    </>
  )


}

export default App;