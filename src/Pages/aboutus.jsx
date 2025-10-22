import React from 'react';
import './AboutUs.css';
import bg from "../assets/images/img/3dimg.jpg";
import kim from "../assets/images/img/kim.jpg";
import ahmd from "../assets/images/img/ahmd.jpg";
const ContactUs = () => {
    return (
        <div>
            {/* Page Heading */}
            <div style={{ paddingTop: '105px' }}>
                <div className="Page-heading-contact text-center">
                    <div className="d-flex justify-content-center">
                        <div className="col-12 col-md-6">
                            <br />
                            <br />
                            <h1 className="text-black text-uppercase"><b>About us</b></h1>
                            <p className="text-black text-uppercase mb-0 fs-1"><b>We are here for you 24/7</b></p>
                            <p className="text-white"></p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Vision and Mission Section */}
            <div className="contactus-bg custom-div1">
                <div className="container-xxl">
                    <div className="row justify-content-center align-items-center">
                        <div className="col-lg-7 d-none d-lg-block">
                            <img src={bg} className="mt-5 object-fit-cover" alt="" />
                        </div>
                        <div className="col-lg-7 col-md-12 py-5 ps-4 ps-md-5">
                            <h4 className="text-uppercase border-custom position-relative mb-4"></h4>
                            <h1 className="text-uppercase font-family-extrabold"><b>Our <span className="text-primary font-family-bold"> Vision </span></b></h1>
                            <p className="small mt-">Our vision is to revolutionize digital media by blending creativity with cutting-edge technology, transforming ordinary videos into captivating, cartoon-style animations. We aim to push the boundaries of visual storytelling, offering a fresh and innovative way to experience video content.</p>
                            <br />
                            <br />
                            <h1 className="text-uppercase font-family-extrabold"><b>Our <span className="text-primary font-family-bold"> Mission </span></b></h1>
                            <p className="small mt-">Our mission is to empower creators and viewers alike by harnessing the power of Stable Diffusion for video cartoonization. Through advanced AI techniques, we aim to provide an easy-to-use platform that turns videos into dynamic cartoonized animations, enhancing user engagement and offering a unique viewing experience. We are dedicated to enhancing creativity and making digital video content more accessible and entertaining for everyone.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Support Section */}
            <div className="contactus-bg custom-div">
                <div className="container-xxl justify-content-center align-items-center pt-5">
                    <div className="text-center pt-md-4">
                        <h1 className="mb-0">
                            <span className="mb-0"> Team </span><span className="text-primary"><b> Support </b></span>
                        </h1>
                        <div className="row py-5 g-5 w-100 mx-auto justify-content-center">
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <div className="card contact-card p-3 py-4">
                                    <div className="card-body">
                                        <img src={kim} alt="" />
                                        <h6 className="card-subtitle my-3 pt-2"><strong>Muhammad Ahmed</strong></h6>
                                        <p className="card-text paragraph">AI Developer</p>
                                        <p className="card-text offer "><strong>ahmdliaqat@gmail.com</strong></p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <div className="card contact-card p-3 py-4">
                                    <div className="card-body">
                                        <img src={ahmd} alt="" />
                                        <h6 className="card-subtitle my-3 pt-2"><strong>Kamil Tariq </strong>
                                        </h6>
                                        <p className="card-text paragraph mb-4">Web Developer</p>
                                        <p className="card-text"><strong>kamiltariq3@gmail.com</strong></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
