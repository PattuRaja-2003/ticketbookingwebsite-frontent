import React from 'react'
import FooterStyle from './Footer.module.css'
import logo from '../assest/logo-BHx-5GOD.svg'
import applogo from '../assest/appStore-6IautTmU.svg'
import playlogo from '../assest/googlePlay-DT9q0T4u.svg'

const Footer = () => {
  return (
    <div className={FooterStyle.container}>
        <div className={FooterStyle.leftSide}>
            <img src={logo} alt="logo" />
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <div className={FooterStyle.leftSideImg}>
            <img src={applogo} alt="App" />
            <img src={playlogo} alt="Play" />
            </div>
        </div>
        <div className={FooterStyle.RightSide}>
        <div className={FooterStyle.content}>
            <h3>Company</h3>
            <ul className={FooterStyle.list}>
                <li>Home</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className={FooterStyle.content}>
            <h3>Get in touch</h3>
            <ul className={FooterStyle.list2}>
                <li>+1-234-567-890</li>
                <li>contact@example.com</li>
            </ul>
        </div>
        </div>
    </div>
  )
}

export default Footer