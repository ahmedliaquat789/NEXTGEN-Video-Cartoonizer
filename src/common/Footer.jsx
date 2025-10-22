import React, { Component } from 'react'
import facebookIcon from '../assets/images/img/facebook.svg'
import tiktoIcon from '../assets/images/img/tiktok-svg.svg'
import linkedinIcon from '../assets/images/img/linkedin.svg'
import instagramIcon from '../assets/images/img/instagram-svg.svg'
import twitterIcon from '../assets/images/img/twitter.svg'
import emailIcon from '../assets/images/img/email.svg'
 

const Footer = () => {
  return (
    <div>
    <footer class="">
        <div class="footer-small bg-black text-center">
            <div className="row w-100 m-0 align-items-center">
                <div className="col-md-6">
                    <div className="d-flex flex-wrap px-4 gap-3 mb-3">
                        <div className="socialbutton">
                            <a href=""><img height={20} width={20} src={facebookIcon} alt="" /></a>
                        </div>
                        <div className="socialbutton">
                            <a href=""><img height={20} width={20} src={tiktoIcon} alt="" /></a>
                        </div>
                        <div className="socialbutton">
                            <a href=""><img height={20} width={20} src={linkedinIcon} alt="" /></a>
                        </div>
                        <div className="socialbutton">
                            <a href=""><img height={20} width={20} src={instagramIcon} alt="" /></a>
                        </div>
                        <div className="socialbutton">
                            <a href=""><img height={20} width={20} src={twitterIcon} alt="" /></a>
                        </div>
                        <div className="socialbutton">
                            <a href=""><img height={20} width={20} src={emailIcon} alt="" /></a>
                        </div>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="text-secondary text-start px-4 px-md-2 mb-3">
                    <h4> Products</h4>
                    <div className="">
                    <a className="text-white" href="">Pricing</a>
                    </div>
                    <div className="">
                    <a className="text-white" href="">Pricing</a>
                    </div>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="text-secondary text-start px-4 px-md-2 mb-3">
                    <h4> Resources</h4>
                    <div className="">
                    <a className="text-white" href="">Blog</a>
                    </div>
                    <div className="">
                    <a className="text-white" href="">Video Guide</a>
                    </div>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="text-secondary text-start px-4 px-md-2 mb-3">
                    <h4> Company</h4>
                    <div className="">
                    <a className="text-white" href="">About Us</a>
                    </div>
                    <div className="">
                    <a className="text-white" href="">Contect Us</a>
                    </div>
                    </div>
                </div>
            </div>
            <div className='footer'><h1 className="footer-logo">NEXTGEN</h1></div>
        </div>
        
        <div class="bg-black text-center py-2 footer-copyright">
            <a href={{}} class="text-decoration-none text-primary">@NextGEN</a> 2024, All Rights Reserved.</div>
    </footer>
</div>
  )
}

export default Footer
