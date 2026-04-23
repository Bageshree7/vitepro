import Header from "./components/Header";
import Slider from "./components/Slider";
import Footer from "./components/Footer";
import Product from "./components/Product";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import PageNotFound from "./components/PageNotFound";
import Register from "./pages/register";
import Login from "./pages/login";


function App() {
  return (
    <>
      <Router>
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <Header />
              </div>
            </div>
          </div>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <div className="row">
                      <div className="col-12">
                        <Slider />
                      </div>
                    </div>


                      <div className="container d-flex gap-4 my-2">
                    <div className="row">
                    <div className="col-6 col-md-4 col-lg-3 col-12">
                      <Product
                        imgSrc="/imgs/222.png"
                        title="Amalfi Coast"
                        text="A spectacular and romantic 40-kilometer stretch of coastline in southern Italy, designated a UNESCO World Heritage site for its unique cultural landscape."
                        btnText="Explore"
                      />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3 col-12">
                      <Product
                        imgSrc="/imgs/7.png"
                        title="Naples"
                        text="The largest city in Southern Italy and the capital of the Campania region, Naples is a bustling, ancient city with a historic center that is a UNESCO World Heritage site."
                        btnText="Explore" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3 col-12">
                      <Product
                        imgSrc="/imgs/22.png"
                        title="Rome"
                        text=" Known as the the Eternal City, Rome is the capital of Italy and a cradle of Western civilization, with a history spanning over two-and-a-half millennia."
                        btnText="Explore" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3 col-12">
                      <Product
                        imgSrc="/imgs/5.png"
                        title="Venice"
                        text="Known as the  City of Canals or The Floating City, Venice is a historic and picturesque city in northeastern Italy, built on an archipelago of 118 small islands."
                        btnText="Explore" />
                    </div>
                      </div>
                    </div>
                  </>
              }
            ></Route>
            <Route path="/About" element={<About />}></Route>
            <Route path="/Service" element={<Service />}></Route>
            <Route path="/Contact" element={<Contact />}></Route>
            <Route path="/Login" element={<Login/>}></Route>
            <Route path="/Register" element={<Register />}></Route>
             <Route path="*" element={<PageNotFound />}></Route>

          </Routes>
          <div className="row">
            <div className="col-12">
              <Footer />
            </div>
          </div>
      </Router>
    </>
      );
}

export default App