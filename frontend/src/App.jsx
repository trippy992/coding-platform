
import {Routes, Route,Navigate } from "react-router";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminPanel from "./pages/AdminPanel";
import { useEffect } from "react";
import { Provider, useDispatch,useSelector } from "react-redux";
import { checkAuth } from "./authSlice";
import {store} from "./store/store"
function App() {

const {isAuthenticated,loading,user}=useSelector((state)=>state.auth);
const dispatch=useDispatch();
useEffect(()=>{
  dispatch(checkAuth())
},[dispatch]);
if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <span className="loading loading-spinner loading-lg"></span>
    </div>;
  }  
return(
    
    <Routes>
      <Route path="/" element={isAuthenticated?<HomePage></HomePage>:<Navigate to="/signup"></Navigate>}></Route>
      <Route path="/admin" element={isAuthenticated && user?.role === 'admin' ? <AdminPanel></AdminPanel> : <Navigate to="/"></Navigate>}></Route>
      <Route path="/login" element={<Login></Login>}></Route>
      <Route path="/signup" element={<Signup></Signup>}></Route>
    </Routes>
    
  )

}
export default App
