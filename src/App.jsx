import "./App.css";
import Auctions from "./components/Auctions/Auctions";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Auctions></Auctions>
      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
