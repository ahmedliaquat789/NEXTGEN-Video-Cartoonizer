import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import bg from "../Pricing/bg.png";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { doc, setDoc } from "firebase/firestore"; // Import setDoc and doc
import { db } from "../../firebase"; // Import Firestore from your Firebase config
import { useAuth } from "../../context/AuthContext"; // Assuming you have a context for user authentication

const Pricing = () => {
    const [show, setShow] = useState(false);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [packageName, setPackageName] = useState(""); // State for package name
    const [packagePrice, setPackagePrice] = useState(""); // State for package price
    
    const stripe = useStripe();
    const elements = useElements();
    const { currentUser } = useAuth(); // Access currentUser from AuthContext
  
    const handleClose = () => setShow(false);
    const handleShow = (packageName, packagePrice) => {
      setPackageName(packageName); // Set the package name
      setPackagePrice(packagePrice); // Set the package price
      setShow(true); // Show the modal
    };
  
    const handleSubmit = async (e) => {
        e.preventDefault();
      
        if (!stripe || !elements) return;
      
        const cardElement = elements.getElement(CardElement);
      
        const { error, paymentMethod } = await stripe.createPaymentMethod({
          type: "card",
          card: cardElement,
          billing_details: { name },
        });
      
        if (error) {
          setMessage(error.message);
        } else {
          if (currentUser && currentUser.email) {
            const emailID = currentUser.email.replace(/\./g, "_"); // Replace '.' with '_' for Firestore ID compatibility
            
            try {
              // Save data with email as the document ID
              await setDoc(doc(db, "paymentRequests", emailID), {
                name: name,
                packageName: packageName,
                packagePrice: packagePrice,
                paymentMethod: paymentMethod.id,
                email: currentUser.email,
                timestamp: new Date(),
              });
      
              setMessage("Payment successful and data saved to Firestore!");
              console.log(paymentMethod);
            } catch (err) {
              setMessage("Failed to save data to Firestore: " + err.message);
            }
          } else {
            setMessage("User email not found.");
          }
        }
      };
      
    return (
        <>
            <div className="PagePadding container">
        <div className="text-center">
          <h1 className="mainHeading mt-5">
            <b>Great start with a plan</b>
          </h1>
          <h5 className="text-secondary mt-3">
            Try NextGEN with our{" "}
            <span>
              <a href="">Free Plan</a>
            </span>
          </h5>
        </div>

        <div className="row mt-5" style={{ justifyContent: "center" }}>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card" style={{ width: "18rem;" }}>
              <div className="card-body border-bottom">
                <h4 className="card-title">Basic</h4>
                <h6 className="card-subtitle mb-2 text-body-secondary">
                  Ideal starter plan
                </h6>
                <h2 className="mb-0">10$</h2>
                <p className="small">per month</p>
                <button
                  className="btn btn-outline-primary w-100 py-3 rounded-pill"
                  onClick={() => handleShow("Basic", "10$")}
                >
                  <b>Go Basic</b>
                </button>
              </div>
              <div className="pb-5">
                {/* List of benefits */}
                <div className="d-flex gap-2 mt-3 mb-2">
                  <svg
                    className="mb-2"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    color="#18191B"
                    style={{ alignSelf: "baseline" }}
                  >
                    <path
                      d="M21.1111 6L9.50003 17L3.38892 10.8889"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p className="mb-0">Remove watermark</p>
                </div>
                <div className="d-flex gap-2 mb-2">
                  <svg
                    className="mb-2"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    color="#18191B"
                    style={{ alignSelf: "baseline" }}
                  >
                    <path
                      d="M21.1111 6L9.50003 17L3.38892 10.8889"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p className="mb-0">No Upload Size Limit</p>
                </div>
                <div className="d-flex gap-2 mb-2">
                  <svg
                    className="mb-2"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    color="#18191B"
                    style={{ alignSelf: "baseline" }}
                  >
                    <path
                      d="M21.1111 6L9.50003 17L3.38892 10.8889"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p className="mb-0">Full HD 1080p Exports</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card" style={{ width: "18rem;" }}>
              <div className="card-body border-bottom">
                <h4 className="card-title">Pro</h4>
                <h6 className="card-subtitle mb-2 text-body-secondary">
                  For pro video creation
                </h6>
                <h2 className="mb-0">30$</h2>
                <p className="small">per month</p>
                <button
                  className="btn btn-outline-primary w-100 py-3 rounded-pill"
                  onClick={() => handleShow("Pro", "30$")}
                >
                  <b>Go Pro</b>
                </button>
              </div>
              <div className="pb-3">
                {/* List of benefits */}
                <div className="d-flex gap-2 mt-3 mb-2">
                  <svg
                    className="mb-2"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    color="#18191B"
                    style={{ alignSelf: "baseline" }}
                  >
                    <path
                      d="M21.1111 6L9.50003 17L3.38892 10.8889"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p className="mb-0">Subtitles 120 min/mo</p>
                </div>
                <div className="d-flex gap-2 mb-2">
                  <svg
                    className="mb-2"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    color="#18191B"
                    style={{ alignSelf: "baseline" }}
                  >
                    <path
                      d="M21.1111 6L9.50003 17L3.38892 10.8889"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p className="mb-0">Clean Audio</p>
                </div>
                <div className="d-flex gap-2 mb-2">
                  <svg
                    className="mb-2"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    color="#18191B"
                    style={{ alignSelf: "baseline" }}
                  >
                    <path
                      d="M21.1111 6L9.50003 17L3.38892 10.8889"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  <p className="mb-0">Eye Contact Correction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
            <div className="CartoonMakerSection mt-5">
                <div className="container text-center py-5">
                    <h4>More than a cartoon maker</h4>
                    <p className="text-secondary mt-4">
                        NextGEN lets you do so much more than just create animated cartoon
                        videos. It’s also a complete editing software, featuring AI tools
                        and more. Need a simple all-in-one tool for your video editing
                        needs? NextGEN has your back. With NextGEN, you can create stunning
                        videos for personal and business purposes, all in just a few clicks.
                        You can also upload audio and include background music to your
                        videos. Try NextGEN today and create amazing videos in just minutes
                        online!
                    </p>

                    <img
                        className="w-100 mt-5"
                        src={bg}
                        alt=""
                    />
                </div>
            </div>
            {/* <div className="" style={{ height: "400px" }}></div> */}

               {/* Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{packageName} Plan Payment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>{packageName} Package</label>
              <input
                type="text"
                className="form-control"
                value={packageName}
                readOnly
              />
            </div>

            <div className="form-group mb-3">
              <label>Payment Amount</label>
              <input
                type="text"
                className="form-control"
                value={packagePrice}
                readOnly
              />
            </div>

            <div className="form-group mb-3">
              <label>Card Details</label>
              <CardElement />
            </div>

            <Button type="submit" disabled={!stripe}>
              Pay Now
            </Button>
          </form>
          {message && <p>{message}</p>}
        </Modal.Body>
      </Modal>
        </>
    );
};

export default Pricing;
