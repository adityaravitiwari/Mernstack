import React from 'react'
import machine1 from "./assets/shopping (1).png";
import machine2 from "./assets/shopping (2).png";
import machine3 from "./assets/shopping (3).png";
import machine4 from "./assets/shopping(4).png";
import "./App.css";

const images = [machine1, machine2, machine3, machine4];


const App = () => {
  return (
    <div className="main">
      <header className="top">
        <div className="nav">
          <div className="logo">
            <h2>
      Logo
            </h2>

          </div>
         <nav className="links">
  <a href="#">Home</a>  
  <a href="#">Services</a>
  <a href="#">About us</a>
  <a href="#">Contact Us</a>
</nav>
<div className="user">Users</div>
        </div>
      </header>
      <div className="section">
<div className="lside">
<h1 className=" title">Revitalize Your
Clothes with Expert
Laundry Services!</h1>

<div className='content'>
  <p >
    Welcome to Laundry Mart, your one-stop solution for fast and fresh cleaning.
We offer Washing Machine, Dryer Machine, Steam Iron Machine, Fold & Pack Machine, and Spot Removal Machine.
Our advanced washing machines ensure deep cleaning with gentle care.</p>

<p>
Powerful dryer machines give perfectly dry clothes in minutes.
Professional steam ironing makes your outfits crisp and ready to wear.
Experience hassle-free laundry with premium services at Laundry Mart!
  </p>


</div>
<h2 className="pricee">
Book a Service Today
</h2>
</div>


<div className="ani">
  <div className="images">

  {images.map((key,val)=>(
    <img key={val} src={key} alt={`machine ${key+1}`} width={100} height={100}/>
  )
  )}

  </div>
  </div>
</div>




</div>










  )
}

export default App;