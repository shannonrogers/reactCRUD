import { BrowserRouter, Routes, Route } from "react-router-dom"
import LoginView from "./Views/LoginView"
import CreateAccountView from "./Views/CreateAccountView"
import ProfileView from "./Views/ProfileView"

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginView />} />
        <Route path="/register" element={<CreateAccountView />} />
        <Route path="/profile" element={<ProfileView />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
