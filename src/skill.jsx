import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as Icons from "@fortawesome/free-solid-svg-icons";

function skill() {
    return (
        <>
            <section className="skill-section">
                <div className="skill-container">
                    <div className="title-skill">
                        <div className="title-row">
                            <img src="./src/image/Html_Image.webp" alt="html" />
                        </div>

                        <div className="title-row">
                            <img src="./src/image/Css_Image.webp" alt="css" />
                        </div>

                        <div className="title-row">
                            <img src="./src/image/JavaScript_Image.webp" alt="javascript" />
                        </div>

                        <div className="title-row">
                            <img src="./src/image/React_Image.webp" alt="react" />
                        </div>
                    </div>
                    <div className="title-icons-social-media" style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', fontSize: '30px', width: '300px', height: '100px', visibility: 'hidden' }}>
                        <div className="linkedn-icon-row">
                            <FontAwesomeIcon icon={Icons.faLinkedin}  style={{ color: 'blue' }}/>
                        </div>

                        <div className="instagram-icon-row">
                            <FontAwesomeIcon icon={Icons.faInstagram} />
                        </div>

                        <div className="github-icon-row">
                            <FontAwesomeIcon icon={Icons.faGithub} />
                        </div>
                    </div>

                    
                </div>
            </section>
        </>
    )
}

export default skill