import React from "react";
import './home.css'
import person from './/..//..//assets/images/person.png'






const Home = () => {
    return (
        <>
            <div className="con2">
                <img src={person} className="img2" />
                <div className="con3">
                    <h2 className="h2">We are full service</h2>
                    <h1 className="h1">Digital Marketing Agency</h1>
                    <h2 className="h3">Welcome to the digital impact</h2>

                    <hr style={{ width: '700px', height: '2px', backgroundColor: ' #0796D6' }} />
                    <p className="p">
                        We partner with our clients with a team of professionals, we are able to provide <br />
                        the best on our side. We strive to be leaders in digital marketing services worldwide <br />
                        by revolutionizing the industry and setting new standards of professionalism and success.Message
                    </p>
                </div>
            </div>
            <button className="btn2">Message Us Now</button>


        </>

    )


}
export default Home;