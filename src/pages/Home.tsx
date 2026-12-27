//import logo from '../assets/logo/M2 Merka2s Construction Logo.png';
import Owner_and_son from "../assets/logo/M2 Owner and Son.jpg";
import Working_Progress from "../assets/Progress_Images/Work in Progress.jpg";
import "../styles/Home.css";

function Home() {
    return (
        <div className="home-container">
            <h1>Welcome to M2 Merka2s Construction</h1>

            <h2>Built On Trust. Built By Family. Built To Last.</h2>
            <h2>A Family Business You Can Trust.</h2>

            <h1>Who are we?</h1>
            <p>
	        Our owner's name is Arturo Mercado-Cancino. He started
            M2 Merka2s Construction as a company to offer his
            carpentry expertise to help those in our community and
            surrounding areas achieve their home renovation goals.
            Our company is located in Macomb County, specifically
            in the village of Romeo. However, we also service those
            in Oakland County and hopefully will be able to expand
            even further one day in the future.
            </p>
            <div className = "about-image">
                        <img
                            src={Owner_and_son}
                            alt="Owner_and_son"
                            width={340}
                            height={420}
                        />
            </div>            
            <p>
                Whether you are looking to start a new project, need
                help finishing one, or are just shopping around for
                pricing, we would like to help. We are a registered and
                insured company. Take advantage of our free consultation
                offer, and someone from our team will reach out to set
                up an appointment to discuss the project, associated
                costs, and desired results.
            </p>
            <div className = "working-image">
                <img
                    src={Working_Progress}
                    alt = "Working in progress"
                    width={340}
                    height={420}
                />
            </div>
            <div className='contact-info'>
                <h3>Contact Information:</h3>
                <p>Phone: 586-894-3206 (Archie)</p>
                <p>Email: <a href="mailto:info@m2merka2sconstruction.com">info@m2merka2sconstruction.com</a></p>
                
            </div>
        </div>
    );
}

export default Home;