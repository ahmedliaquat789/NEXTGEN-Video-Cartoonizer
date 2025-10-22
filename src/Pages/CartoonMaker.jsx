import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase"; // Import Firebase auth instance
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase"; // Your Firebase config
import cameraimg from "../assets/images/camera-ink.png";
import frontend from "../assets/images/img/front.jpg";
import bg from "../assets/images/bg-imgs/bg.png";
import VideoEditing from "../assets/videos/VideoEditing.mp4";
import VideoEditing1 from "../assets/videos/VideoEditing1.mp4";

// Chatbot dataset
const chatbotData = {
  questions: [
    "what is stable diffusion",
    "how to upscale video",
    "what is text to image",
    "how to cartoonize video",
    "what is video upscaling",
    "what is image upscaling",
    "how to use text to image",
    "is login required",
  ],
  answers: [
    "Stable Diffusion is an AI model that generates high-quality images from text descriptions.",
    "Upload your video, click process, and our AI will enhance the resolution automatically.",
    "Text to Image converts your text descriptions into AI-generated images using our Flux model.",
    "Upload your video and our AI will convert it into Disney-style animation automatically.",
    "Video upscaling uses AI to improve video quality and increase resolution.",
    "Image upscaling enhances image resolution and quality using AI technology.",
    "Simply type your description, click generate, and AI creates matching images.",
    "Yes, login is required to access our AI features and tools.",
  ]
};

const CartoonMaker = () => {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(null); // To hold the user authentication state
  const [currentUser, setCurrentUser] = useState(null);
  const [modalMessage, setModalMessage] = useState("");
  const [userPackage, setUserPackage] = useState(null);
  const navigate = useNavigate(); // Hook to navigate programmatically

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { type: "bot", text: "Hello! How can I help you today?" }
  ]);

  useEffect(() => {

    if (currentUser?.email) {
      fetchUserPackage(currentUser.email);
    }
  
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        fetchUserPackage(user.email);
      } else {
        setCurrentUser(null);
        setUserPackage(null);
      }
    });

    return () => unsubscribe();
  }, [currentUser]);

  const handleTextToImageClick = () => {
    if (!currentUser) {
      setModalMessage("Please login to access this feature.");
      setShowModal(true);
      return;
    }
  
    if (userPackage === "basic" || userPackage === "pro") {
      navigate("/text2image");
    } else {
      setModalMessage("You need at least a Basic subscription to access Text to Image feature. Please upgrade your package.");
      setShowModal(true);
    }
  };
  
  const handleCartoonizeClick = () => {
    if (!currentUser) {
      setModalMessage("Please login to access this feature.");
      setShowModal(true);
      return;
    }
    navigate("/guide");
  };

  const closeModal = () => {
    setShowModal(false);
    if (!currentUser) {
      navigate("/login");
    }
  };


  const findAnswer = (question) => {
    const bestMatch = chatbotData.questions.findIndex(q => 
      q.toLowerCase().includes(question.toLowerCase())
    );
    return bestMatch !== -1 
      ? chatbotData.answers[bestMatch]
      : "I'm not sure about that. Please ask about our features like video upscaling, text to image, or cartoonization.";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!userMessage.trim()) return;

    setChatMessages(prev => [...prev, { type: "user", text: userMessage }]);
    
    const botResponse = findAnswer(userMessage);
    setTimeout(() => {
      setChatMessages(prev => [...prev, { type: "bot", text: botResponse }]);
    }, 500);

    setUserMessage("");
  };

  const fetchUserPackage = async (email) => {
    const userEmailId = email.replace(/\./g, "_");
    const docRef = doc(db, "paymentRequests", userEmailId);

    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserPackage(docSnap.data().packageName.trim().toLowerCase());
      } else {
        setUserPackage(null);
      }
    } catch (error) {
      console.error("Error fetching subscription details:", error);
    }
  };

  const handleVideoUpscaleClick = () => {
    if (!currentUser) {
      setModalMessage("Please login to access this feature.");
      setShowModal(true);
      return;
    }

    if (userPackage === "pro") {
      navigate("/videoupscale");
    } else {
      setModalMessage("You need a Pro subscription to access video upscaling. Please upgrade your package.");
      setShowModal(true);
    }
  };

  const handleImageUpscaleClick = () => {
    if (!currentUser) {
      setModalMessage("Please login to access this feature.");
      setShowModal(true);
      return;
    }

    if (userPackage === "basic" || userPackage === "pro") {
      navigate("/imageupscale");
    } else {
      setModalMessage("You need at least a Basic subscription to access image upscaling. Please upgrade your package.");
      setShowModal(true);
    }
  };

  const handleImageToImageClick = () => {
    if (!currentUser) {
      setModalMessage("Please login to access this feature.");
      setShowModal(true);
      return;
    }

    if (userPackage === "basic" || userPackage === "pro") {
      navigate("/image2image");  // Make sure this route matches your router configuration
    } else {
      setModalMessage("You need at least a Basic subscription to access Image to Image feature. Please upgrade your package.");
      setShowModal(true);
    }
  };

  return (
    <>
      <div className="PagePadding container">
        <div className="text-center">
          <h1 className="mainHeading mt-5">Cartoon Maker</h1>
          <p className="text-secondary mt-3">
            Create animated cartoon videos with NextGEN's cartoon maker. Create
          </p>
          <div className="container">
            <a className="custom-button" href="#" onClick={handleCartoonizeClick}>
              Cartoonize Video
            </a>
          </div>
          <img
            className="custom-image"
            src={frontend}
            alt=""
          />
        </div>

        <div className="row">
          <div className="col-md-6">
            <h1 > <br />How to make Disney Style cartoon videos:</h1>
            <div className="mt-3">
              <div className="d-flex flex-wrap align-items-center gap-4 ">
                <div className="NumbersDiv">1</div>
                <h4 className="mb-0">Upload Video</h4>
              </div>
              <p className="text-secondary mt-3">
                Upload the video from your library who you want to convert into cartoonize video!
              </p>
            </div>

            <div className="mt-5">
              <div className="d-flex flex-wrap align-items-center gap-4 ">
                <div className="NumbersDiv">2</div>
                <h4 className="mb-0">Process Video</h4>
              </div>
              <p className="text-secondary mt-3">
                Press the Process Video Button then it will convert the uploaded video into a disey style cartoon!
              </p>
            </div>

            <div className="mt-5">
              <div className="d-flex flex-wrap align-items-center gap-4 ">
                <div className="NumbersDiv">3</div>
                <h4 className="mb-0">Download</h4>
              </div>
              <p className="text-secondary mt-3">
                After the processing you can easily download that video Share and Enjoy!
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <img
              className="image2"
              src="https://media.licdn.com/dms/image/D4E12AQE_RdYjqFcuww/article-cover_image-shrink_720_1280/0/1680981775461?e=2147483647&v=beta&t=jJ_5gW9WdQ_kO28R7EZD70TsRXyUQ108dGLxWNCbW28"
              alt=""
              srcset=""
            />
          </div>
        </div>

        <div className="p-5 mt-5 DiscoverMoreSection">
          <h3>Discover more</h3>
          <div className="d-flex flex-wrap align-items-center flex-wrap mt-5 gap-2">
            <button type="button" className="btn btn-outline-primary">
              <p className="mb-1">Animated Wallpaper Maker</p>
            </button>

            <button type="button" className="btn btn-outline-primary">
              <p className="mb-1">Animation for Social Media</p>
            </button>
            <button type="button" className="btn btn-outline-primary">
              <p className="mb-1">Instagram Animation</p>
            </button>
            <button type="button" className="btn btn-outline-primary">
              <p className="mb-1">Motion Graphics Creator</p>
            </button>
            <button type="button" className="btn btn-outline-primary">
              <p className="mb-1">TikTok Animation</p>
            </button>
            <button type="button" className="btn btn-outline-primary">
              <p className="mb-1">YouTube Animation</p>
            </button>
          </div>
        </div>
      </div>
      <div className="PagePadding container">
        <div className="row mt-5 g-3 w-100 mx-0 ">
          <div className="col-12 col-md-6 col-lg-4 ">
            <div className="bg-white rounded-5 main-card-section">
              <div className="p-4 pt-0">
                <div className="image-container">
                  <img
                    alt=""
                    className="w-100 image-section"
                    loading="lazy"
                    src={cameraimg}
                  />
                </div>
                <div className="video-container">
                  <video
                    muted
                    autoPlay
                    playsInline
                    loop
                    className="rounded-5 w-100 video-section"
                    src={VideoEditing}
                  ></video>
                </div>

                <div className="text-center heading-section">
                  <h3>Video Upscaling</h3>
                </div>
                <div className="text-center paragraph-section">
                  <p>Upscale your pro-looking videos, effortlessly.</p>
                </div>

                <div className="container">
                  <div className="text-center button-section mt-2">
                    <button className="btn btn-primary" onClick={handleVideoUpscaleClick}>
                      Explore
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-4 ">
            <div className="bg-white rounded-5 main-card-section">
              <div className="p-4 pt-0">
                <div className="image-container">
                  <img
                    alt=""
                    className="w-100 image-section"
                    loading="lazy"
                    src={cameraimg}
                  />
                </div>
                <div className="video-container">
                  <video
                    muted
                    autoPlay
                    playsInline
                    loop
                    className="rounded-5 w-100 video-section"
                    src={VideoEditing1}
                  ></video>
                </div>

                <div className="text-center heading-section">
                  <h3>Image Upscaling</h3>
                </div>
                <div className="text-center paragraph-section">
                  <p>Upscale your pro-looking Images, effortlessly.</p>
                </div>
                <div className="container">
                  <div className="text-center button-section mt-2">
                    <button className="btn btn-primary" onClick={handleImageUpscaleClick}>
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-4 ">
            <div className="bg-white rounded-5 main-card-section">
              <div className="p-4 pt-0">
                <div className="image-container">
                  <img
                    alt=""
                    className="w-100 image-section"
                    loading="lazy"
                    src={cameraimg}
                  />
                </div>
                <div className="video-container">
                  <video
                    muted
                    autoPlay
                    playsInline
                    loop
                    className="rounded-5 w-100 video-section"
                    src={VideoEditing}
                  ></video>
                </div>

                <div className="text-center heading-section">
                  <h3>Text to Image</h3>
                </div>
                <div className="text-center paragraph-section">
                  <p>Create Stunning Images using Flux Model.</p>
                </div>

                <div className="container">
                  <div className="text-center button-section mt-2">
                    <button className="btn btn-primary" onClick={handleTextToImageClick}>
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="row mt-5 justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="bg-white rounded-5 main-card-section">
            <div className="p-4 pt-0">
              <div className="image-container">
                <img
                  alt=""
                  className="w-100 image-section"
                  loading="lazy"
                  src={cameraimg}
                />
              </div>
              <div className="video-container">
                <video
                  muted
                  autoPlay
                  playsInline
                  loop
                  className="rounded-5 w-100 video-section"
                  src={VideoEditing}
                ></video>
              </div>

              <div className="text-center heading-section">
                <h3>Image to Image</h3>
              </div>
              <div className="text-center paragraph-section">
                <p>Transform your images using AI-powered image generation.</p>
              </div>

              <div className="container">
                <div className="text-center button-section mt-2">
                  <button 
                    className="btn btn-primary" 
                    onClick={handleImageToImageClick}
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        


      </div>
      <div className="cartoonMakerSection mt-5">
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
          <div className="container">
            <div style={{paddingTop: '20px'}}>
              <a className="custom-button" href="#" onClick={handleCartoonizeClick}>
                Cartoonize Video
              </a>
            </div>
          </div>
          <img
            className="w-100 mt-5"
            src={bg}
            alt=""
          />
        </div>
      </div>
      
       {/* Modal Component */}
       {showModal && (
        <div className="modal show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Notice</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <p>{modalMessage}</p>
              </div>
              <div className="modal-footer">
                {!currentUser ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-md btn-danger rounded-pill"
                      onClick={() => setShowModal(false)}
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      className="btn btn-md btn-primary"
                      onClick={() => navigate("/login")}
                    >
                      Login
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-md btn-primary"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      
        <div className={`chat-widget ${isChatOpen ? 'open' : ''}`}>
        <button 
          className="chat-toggle"
          onClick={() => setIsChatOpen(!isChatOpen)}
        >
          {isChatOpen ? '×' : '?'}
        </button>
        
        {isChatOpen && (
          <div className="chat-container">
            <div className="chat-messages">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.type}`}>
                  {msg.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="chat-input">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Ask about our features..."
              />
              <button type="submit">Send</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

const styles = `
.chat-widget {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}

.chat-toggle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #007bff;
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
}

.chat-container {
  position: absolute;
  bottom: 70px;
  right: 0;
  width: 300px;
  height: 400px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 15px;
}

.message {
  margin: 8px 0;
  padding: 8px 12px;
  border-radius: 15px;
  max-width: 80%;
}

.message.bot {
  background: #f0f0f0;
  align-self: flex-start;
}

.message.user {
  background: #007bff;
  color: white;
  align-self: flex-end;
}

.chat-input {
  display: flex;
  padding: 10px;
  border-top: 1px solid #eee;
}

.chat-input input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 20px;
  margin-right: 8px;
}

.chat-input button {
  padding: 8px 15px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

export default CartoonMaker;