import React from "react";
import './portfolio.css'
import Revive from '..//..//assets/images/revive.jpg'
import Witch from '..//..//assets/images/Voeux.jpg'
import Kingz from '..//..//assets/images/The kingz.jpg'
import Unifresh from '..//..//assets/images/Unifresh.jpg'
import USA from '..//..//assets/images/USA Flag.jpg'
import UK from '..//..//assets/images/UK Flag.jpg'
import CANADA from '..//..//assets/images/Canada Flag.jpg'
import map from '..//..//assets/images/map.png'









const Portfolio = () => {
    return (
        <>
            <h1 className="project">Project We Have Deliver</h1>
            <p>
                Over the past 10 years, we have designed and built a wide range of high-quality products
                from scratch. Our team has finished various web and mobile
                apps  <br /> related to various spheres including e-learning, healthcare,
                e-commerce, advertising, augmented reality, action sports, finance and sharing economy.
            </p>
            <div className="con01">
                < div className="industry">
                    <h5>INDUSTRY</h5>
                    <h2>REVIVE</h2>
                    <h5>Revive Beauty Salon & Institute</h5>
                    <h2> 🧊 WEB DEVELOPMENT</h2>
                    <h2>🧊 QUALITY ASSURANCE</h2>
                    <span className="react ">⚛</span>
                    <span className="aw">🇦🇼</span>

                </div>

                <img src={Revive} className="revive" />


            </div>
            <div className="con01">
                <img src={Witch} className="witch" />

                < div className="industry">
                    <h5>INDUSTRY</h5>
                    <h2>VOEUX</h2>
                    <h5>Natural Skin Care</h5>
                    <h2> 🧊 WEB DEVELOPMENT</h2>
                    <h2>🧊 QUALITY ASSURANCE</h2>
                    <span className="react ">⚛</span>
                    <span className="aw">🇦🇼</span>

                </div>


            </div>
            <div className="con01">

                < div className="industry">
                    <h5>INDUSTRY</h5>
                    <h2>KINGZ</h2>
                    <h5>Ecommerce Website</h5>
                    <h2> 🧊 WEB DEVELOPMENT</h2>
                    <h2>🧊 QUALITY ASSURANCE</h2>
                    <span className="react ">⚛</span>
                    <span className="aw">🇦🇼</span>

                </div>
                <img src={Kingz} className="kingz" />


            </div>
            <div className="con01">
                <img src={Unifresh} className="unifresh" />

                < div className="industry">
                    <h5>INDUSTRY</h5>
                    <h2>Unifresh</h2>
                    <h5>Ecommerce Website</h5>
                    <h2> 🧊 WEB DEVELOPMENT</h2>
                    <h2>🧊 QUALITY ASSURANCE</h2>
                    <span className="react ">⚛</span>
                    <span className="aw">🇦🇼</span>

                </div>


            </div>

            <div>
                <h2 className="feel">Feel Free To <span>Contact</span> Us By Submitting <br />
<span>
Form Or Contact Live Support</span></h2>
<div className="form">
    <img src={map}className="map"/>
    <form>
        <div className="form1">
        <label htmlFor="">Name</label><br />
        <input type="text" placeholder="your name" required /> <br />
        <label htmlFor="">Surname</label><br />
        <input type="text" placeholder="enter surname" required /> <br />
        <label htmlFor="">Email</label><br />
    <input type="text" placeholder="enter number" required /> <br />
        <label htmlFor="">Contact </label><br />
        <input type="tel" placeholder="enter number " /> <br /> <br /> <br />
        <button className="submit">SUBMIT</button>
        </div>
    </form>
</div>
<div className="contact">
    <span style={{marginLeft:'120px'}}>📞</span>
    <span style={{color:'black'}}>+447424997026 <br />
+447900190002</span>


<span>✉︎</span>
<span style={{color:'black'}}>info@thedigitalimpacts.com </span>
</div>
 </div>
           
            <div className="table">

                <div className="first">

                    <span className="all1">Company</span>
                    <span className="all">About</span>
                    <span className="all">Why Choose Us</span>
                    <span className="all">Team</span>
                    <span className="all">Pricing&Plan</span>
                    <span className="all">Contac</span>
                    <span className="all">Investor</span>
                </div>
                <div className="second">

                    <span className="all1">  SERVICES</span>
                    <span className="all">Web Design&Development</span>
                    <span className="all" >Why Choose US</span>
                    <span className="all">Specialized SEO Services</span>
                    <span className="all">Specialized Social Services</span>
                    <span className="all">Specialized Graphics Services</span>
                    <span className="all">Investors</span>
                </div>
                <div className="third">
                    <span className="all1">RESOURCES</span>
                    <span className="all">Portfolio</span>
                    <span className="all">Terms of Services</span>
                    <span className="all">Help & FAQ</span>
                    <span className="all">Contact Us</span>
                    <span className="all">Site map</span>
                    <span className="all">
                        <button className="button">Follow us</button> <br />
                        <button className="button1">ⓕ</button>
                        <button className="button1">🅾</button>
                        <button className="button1">𝕏</button>
                        <button className="button1">🇮🇳</button>

                    </span>

                </div>


            </div>
            <div className="flag">
                <div className="us">
                    <img src={USA} className="USA" />
                    <p className="pp">USA : <br />
                        1st Avenue, SW, Hickory,NC, USA <br />

                        Email: info@thedigitalimpacts.com</p>
                </div>
                <div className="ukk">
                    <img src={UK} className="UK" />
                   <p className="pp"> UK : <br />
                    1st Avenue, SW, Hickory,NC, UK <br />

                    Email: info@thedigitalimpacts.com</p>
            </div>
            <div className="cana">
                <img src={CANADA} className="CANADA" />
               <p className="pp"> Canada : <br />
                1st Avenue, SW, Hickory,NC, CANADA <br />

                Email: info@thedigitalimpacts.com</p>
            
        </div >



            </div >
            <center>
            <span className="copyright">Copyright © 2022 The Digital Impacts. All rights reserved</span>
            </center>

           
        </>
    )
}
export default Portfolio