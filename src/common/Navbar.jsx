import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { auth } from "../firebase";
import logoBlack from "../assets/images/logo/NextGEN-black-02.svg";
import PropertyImg from "../assets/images/img/PropertyImage.svg";
import AboutIcon from "../assets/images/img/AboutIcon.svg";
import VideoIcon from "../assets/images/img/VideoIcon.svg";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        const userRef = doc(getFirestore(), "users", firebaseUser.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          setUsername(docSnap.data().username);
        } else {
          console.log("No such document!");
        }
      } else {
        setUser(null);
        setUsername("");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth)
      .then(() => console.log("User signed out!"))
      .catch((error) => console.error("Error signing out:", error));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--collapsed" : ""}`}>
      <div className="navbar__container">
        <a className="navbar-brand" href="/">
          <img width={100} height={30} src={logoBlack} alt="logo" />
        </a>

        {scrolled && (
          <div
            className="navbar__plus-icon"
            onMouseEnter={() => setScrolled(false)}
          >
            <span>+</span>
          </div>
        )}

        <ul className="navbar__links">
          <li className="position-relative">
            <button
              type="button"
              className="btn btn-lg btn-outline dropdown-toggle dropdown-btn-toggle rounded-pill"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
              style={{ position: "relative" }}
            >
              Resources
            </button>
            <div className="dropdown-menu p-2 resources-dropdown-container">
              <div className="d-flex align-items-center justify-content-center gap-3">
                <Link to="blogs" className="text-decoration-none">
                  <div className="resources-menues p-3 rounded-2">
                    <div className="d-flex align-items-center gap-3">
                      <div>
                        <img src={PropertyImg} alt="PropertyImg" />
                      </div>
                      <div>
                        <h6 className="mb-0">NextGEN Blog</h6>
                      </div>
                    </div>
                    <p className="text-secondary mt-2 small">
                      Hashtags that will help to grow your social account
                    </p>
                  </div>
                </Link>
                <Link to="aboutus">
                  <div className="resources-menues p-4 rounded-2">
                    <div className="d-flex align-items-center gap-3">
                      <div>
                        <img
                          src={AboutIcon}
                          alt="AboutIcon"
                          style={{ width: "60px", height: "57px" }}
                        />
                      </div>
                      <div>
                        <h6 className="mb-0">About us</h6>
                      </div>
                    </div>
                    <p className="text-secondary mt-2 small">
                      Check out our Information
                    </p>
                  </div>
                </Link>
                <Link to="https://youtu.be/P2v1oLAH7mc?si=Eauz-DsdLSaGrmrO">
                  <div className="resources-menues p-3 rounded-2">
                    <div className="d-flex align-items-center gap-3">
                      <div>
                        <img src={VideoIcon} alt="VideoIcon" />
                      </div>
                      <div>
                        <h6 className="mb-0">Video Guides</h6>
                      </div>
                    </div>
                    <p className="text-secondary mt-2 small">
                      Check out our YouTube channel for more video tutorials and
                      courses
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </li>

          <li>
            <Link to="/pricing" className="btn btn-lg btn-outline rounded-pill">
              Pricing
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/extension" className="btn btn-lg btn-outline rounded-pill">
              Extension
            </Link>
          </li>

          <div className="d-flex gap-2">
            {user ? (
              <div>
                <button type="button" className="btn btn-lg btn-lightGrey rounded-pill">
                  <p className="mb-1">Hello, {username}</p>
                </button>
                <button
                  type="button"
                  className="btn btn-lg btn-danger rounded-pill"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <div>
                  <Link to="/login">
                    <button type="button" className="btn btn-lg btn-lightGrey rounded-pill">
                      Login
                    </button>
                  </Link>
                </div>
                <div>
                  <Link to="/signup">
                    <button type="button" className="btn btn-lg btn-dark rounded-pill">
                      Sign Up
                    </button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
