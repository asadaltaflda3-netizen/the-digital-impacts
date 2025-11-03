
           
           
           import estate from './/..//..//assets/images/estate.jpg'
import education from '..//..//assets/images/education.jpg'
import commerce from '..//..//assets/images/commerce.jpg'
import hospital from '..//..//assets/images/hospitality.jpg'
import health from '..//..//assets/images/health-care.jpg'
import fintech from '..//..//assets/images/fintech.jpg'

const Services = ()=>{
    return(

        <>
               
           
           <h2 className="h01">We <span>Provide</span> The Best <br />
                Services With <span>Our</span> <br />
                <span>Developers</span></h2>
            <div className="cardcon1">
                <div className="card1">
                    <h3>Digital Marketing</h3>
                    <span>⚙️</span>
                    <p>The <span>Digital Impacts have </span>  <br /> compiled a list of the best  <br />
                        digital marketing companies in <br />
                        the world.</p>
                </div>
                <div className="card2">
                    <h3>Web Development</h3>
                    <span>🚀</span>
                    <p>
                        Web design services comprise
                        the process of user interface
                        <span>(UI) </span> and user experience <span> (UX) </span>
                        design of any web-based <br /> solution.
                    </p>
                </div>
                <div className="card3">
                    <h3>Graphic Designing</h3>
                    <span>☐</span>
                    <p>
                        Create visual concepts to communicate
                        ideas that inspire and captivate consumers,
                        creative thinking, an aptitude towards art and design


                    </p>
                </div>

            </div>
            <div className="cardcon2">
                <div className="card4">
                    <h3>Contact Writer</h3>
                    <span>📝</span>
                    <p>
                        That <span>content</span> can include blog posts,
                        video or podcast scripts, ebooks or whitepapers,
                        press releases, product category descriptions,
                        landing page or social media



                    </p>
                </div>
                <div className="card5">
                    <h3>SEO</h3>
                    <span>🍃</span>
                    <p>
                        Help search engines find, crawl,
                        and index your content efficiently. The website can
                        become easily findable, more relevant and
                        popular towards user search querie.


                    </p>
                </div>
            </div>

            <div className="indusrtry">
                <h1 className="h001">Industries We <br />
                    <span>Work With </span>
                </h1>
                <p>
                    We work as a technology partner for various industries <br />
Our expertise can be applied to the specific demands <br />
and nuances in your industry


                </p>
            </div>
            <div className="con02" >
            <div className="scard1">
                <div>
                <img src={estate} style={{width:'200px'}}/>
                <h3>REAL ESTATE</h3>
                </div>
                <div>
                    <img src={education} style={{width:'200px'}}/>
                    <h3>EDUCATION</h3>
                </div>
                   <div>
                    <img src={commerce} style={{width:'200px'}}/>
                    <h3>COMMERCE</h3>
                </div>
            </div>
             <div className="scard1">
                <div>
                <img src={hospital} style={{width:'200px'}}/>
                <h3>HOSPITALITY</h3>
                </div>
                <div>
                    <img src={health} style={{width:'200px'}}/>
                    <h3>HEALTH</h3>
                </div>
                   <div>
                    <img src={fintech} style={{width:'200px'}}/>
                    <h3>FINTECH</h3>
                </div>
            </div>
        </div>
        
        
        </>
    )
}
export default Services
    