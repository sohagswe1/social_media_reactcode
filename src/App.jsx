import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Firstpage/Login";
import Register from "./Firstpage/Register";
import Home from "./Home/home";


// PrivateRoute এখন দরকার নেই যদি আপনার কোনো প্রোটেক্টেড ড্যাশবোর্ড না থাকে।
// তবে ভবিষ্যতে লাগলে এটা এভাবেই থাকবে।

function App() {
  return (
    <BrowserRouter>
   <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* এখানে বড় হাতের Home দিন */}
      <Route path="/home" element={<Home />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;