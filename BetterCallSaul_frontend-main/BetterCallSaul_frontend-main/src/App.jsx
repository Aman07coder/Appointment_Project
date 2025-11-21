import { Route, Routes } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Faaltu from "./pages/Faaltu";
import Home from "./pages/common/Home";
import UserProfile from "./pages/User/Profile";
import CheckAuth from "./pages/common/Check_auth";
import ShowLawyers from "./pages/common/ShowLawyers";
import { useSelector } from 'react-redux';
import ViewProfile from "./pages/Advocate/ViewProfile";
import AdvocateProfile from './pages/Advocate/Profile'
function App() {
  const IsAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const User = useSelector((state) => state.auth.role);

  return (
    <div className="flex bg-white flex-col overflow-hidden">
      <Routes>
        <Route
          path="/"
          element={
            <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
              <Home />
            </CheckAuth>
          }
        />
        
        {/* Dynamic Lawyer Routes */}
        <Route path="User/:lawType" element={<CheckAuth IsAuthenticated={IsAuthenticated} User={User}> <ShowLawyers />  </CheckAuth>} />
        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
              <Login />
            </CheckAuth>
          }
        />
        <Route
          path="/register"
          element={
            <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
              <Register />
            </CheckAuth>
          }
        />
        {/* User Routes */}
        <Route path="/User">
        <Route path="Appointment/:id" element={ <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
              <ViewProfile/>
            </CheckAuth>}/>
          <Route path="Profile" element={ <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
            <UserProfile />
            </CheckAuth>} />
        </Route>

        {/* Advocate Routes */}
        <Route path="/Advocate">
          <Route path="/Advocate/Profile" element= { <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
            <AdvocateProfile />
            </CheckAuth>}/>
        </Route>

        {/* Catch-All Route */}
        <Route path="*" element={ <CheckAuth IsAuthenticated={IsAuthenticated} User={User}>
            <Faaltu />
            </CheckAuth>} />
      </Routes>
    </div>
  );
}

export default App;
