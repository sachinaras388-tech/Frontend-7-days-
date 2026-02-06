import React from 'react'
import './footer.css'

const Footer = () => {
  return (
    <div style={{backgroundColor:"#fff",marginTop:"0px"}}>
        <h1 style={{color:"#000000", textAlign:"center", fontSize:"3rem", marginTop:"5%"}}>ZOMOTO</h1>


      <div className="main-head1">
        <div className="box">

          <ul className="footer-col">
            <li>Eternal</li>
            <li>Zomato</li>
            <li>Blinkit</li>
            <li>District</li>
            <li>Hyperpure</li>
            <li>Feeding India</li>
            <li>Investor Relations</li>
          </ul>

          <ul className="footer-col">
            <li>For Restaurants</li>
            <li>Partner With Us</li>
            <li>Apps For You</li>
            <li>Restaurant Consulting</li>
          </ul>

          <ul className="footer-col">
            <li>For Delivery Partners</li>
            <li>Partner With Us</li>
            <li>Apps For You</li>
          </ul>

          <ul className="footer-col">
            <li>Learn More</li>
            <li>Privacy</li>
            <li>Security</li>
            <li>Terms of Service</li>
            <li>Help & Support</li>
            <li>Report a Fraud</li>
          </ul>

          <div className="img-style">
            <img src="https://b.zmtcdn.com/data/o2_assets/df6464de32f4a09262cee301f65aaa661739351256.png" alt="" />
            <img src="https://b.zmtcdn.com/data/o2_assets/aad864bd17860b27634fe621001c32db1739350431.png" alt="" />
          </div>

        </div>
      </div>
    </div>
  );
};


export default Footer;
