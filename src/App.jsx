import Navbar from "./components/Navbar.jsx";
import TextForm from "./components/TextForm.jsx";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Navbar title="TextUtils Pro" aboutText="About" />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <TextForm heading="Transform Your Text Instantly" />
      </div>
    </div>
  )
}

export default App