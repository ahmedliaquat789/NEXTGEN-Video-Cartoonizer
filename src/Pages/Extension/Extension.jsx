import React, { useEffect, useState } from "react";
import blogsImg from "../../assets/images/img/extension.png";
import { useAuth } from "../../context/AuthContext"; // Assuming you have an AuthContext
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase"; // Your Firebase config
import extensionFile from "../../Pages/Extension/Extension.rar"; // Path to the extension zip file

const Extension = () => {
  const { currentUser } = useAuth(); // Access current logged-in user
  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const handleDownload = async () => {
    if (!currentUser) {
      setMessage("You must be logged in to download the extension.");
      return;
    }
  
    const userEmailId = currentUser.email.replace(/\./g, "_"); // Replace '.' with '_' for Firestore ID
    const docRef = doc(db, "paymentRequests", userEmailId);
  
    try {
      const docSnap = await getDoc(docRef);
  
      if (docSnap.exists()) {
        const userPackage = docSnap.data().packageName.trim().toLowerCase();
  
        if (userPackage === "pro") {
          // Allow download
          window.location.href = extensionFile;
        } else {
          setMessage("You need a Pro subscription to download the extension.");
        }
      } else {
        setMessage("Pro subscription Needed.");
      }
    } catch (error) {
      setMessage("Error fetching subscription details: " + error.message);
    }
  };
  

  return (
    <div className="bg-color-blogs pb-5">
      <div className="PagePadding container">
        <div className="mb-4">
          <h1 className="mainHeading mt-3">NextGEN Extension</h1>
          <p className="fs-5 mt-3">Get NextGEN Extension</p>
        </div>
        <div className="row card-blog">
          <div className="col-md-7 p-0">
            <img className="w-100" src={blogsImg} alt="Extension Preview" />
          </div>
          <div className="col-md-5 d-flex align-items-center">
            <div className="p-5">
              <h2>Get the Benefits of NextGEN with the Extension</h2>
              <p className="fs-6 mt-3">
                Download this extension to cartoonize unlimited videos locally in your browser!
              </p>
              <button
                className="btn btn-lg glow-on-hover rounded-pill p-2"
                onClick={handleDownload}
              >
                Get Extension
              </button>
              {message && <p className="mt-3 text-danger">{message}</p>}
            </div>
          </div>
        </div>
        <div className="d-flex flex-wrap mt-3 gap-3 justify-content-center"></div>
      </div>
    </div>
  );
};

export default Extension;
