import React, { useState, useRef } from "react";
import ClipLoader from "react-spinners/ClipLoader"; // Import the spinner from react-spinners

const VideoGuide = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [videoURL, setVideoURL] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processedVideoURL, setProcessedVideoURL] = useState(null);
    const [videoDimensions, setVideoDimensions] = useState({ width: 0, height: 0 });
    const fileInputRef = useRef(null);

    // Handle file selection
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
        setVideoURL(URL.createObjectURL(file));

        const videoElement = document.createElement("video");
        videoElement.src = URL.createObjectURL(file);
        videoElement.onloadedmetadata = () => {
            setVideoDimensions({
                width: videoElement.videoWidth,
                height: videoElement.videoHeight,
            });
        };
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleProcessVideo = async () => {
        if (!selectedFile) {
            alert("Please select a video to process.");
            return;
        }
    
        setIsProcessing(true);
        setProcessedVideoURL(null); // Reset processed video URL
    
        const formData = new FormData();
        formData.append("file", selectedFile);
    
        try {
            const response = await fetch("http://localhost:5002/upload", {
                method: "POST",
                body: formData,
            });
    
            const result = await response.json();
    
            if (result.success) {
                console.log("Processing complete, video URL:", result.video_url);
                setProcessedVideoURL(result.video_url);
            } else {
                console.error("Error:", result.error);
                alert("Error processing video: " + result.error);
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error processing video. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };
    
    const handleDownload = () => {
        if (processedVideoURL) {
            const link = document.createElement("a");
            link.href = processedVideoURL;
            link.download = "processed_video.mp4";
            link.click();
        } else {
            alert("No processed video available.");
        }
    };

    return (
        <div className="bg-color-blogs pb-5">
            <div className="PagePadding container">
                <div className="text-center">
                    <br />
                    <br /><br />
                    <br />
                    <h1 className="mt-5">NextGEN Video Cartoonizer</h1>
                    <div className="row">
                        <div className="col-3">
                            <div className="d-flex flex-column flex-wrap mt-5 gap-2">
                                <input
                                    type="file"
                                    accept="video/mp4"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleFileChange}
                                />
                                
                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleUploadClick}
                                >
                                    Upload Video
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleProcessVideo}
                                >
                                    Process Video
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleDownload}
                                >
                                    Download Video
                                </button>
                            </div>
                        </div>

                        <div className="col-7 position-relative">
                            {videoURL ? (
                                <div className="video-container" style={{ position: "relative" }}>
                                    <video
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%", // Prevents horizontal overflow
                                            maxHeight: "500px", // You can change this to suit your needs
                                            objectFit: "contain", // Ensures the video maintains aspect ratio
                                            margin: "0 auto", // Centers the video horizontally
                                        }}
                                        controls
                                        src={videoURL}
                                    ></video>

                                    {isProcessing && (
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: "50%",
                                                left: "50%",
                                                transform: "translate(-50%, -50%)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                background: "rgba(0, 0, 0, 0.5)",
                                                padding: "20px",
                                                borderRadius: "10px",
                                            }}
                                        >
                                            <ClipLoader size={50} color={"#ffffff"} loading={isProcessing} />
                                            <span className="ml-2" style={{ color: "white" }}>Processing...</span>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <p className="my-5">No video uploaded</p>
                            )}

                            {processedVideoURL && (
                                <div className="video-container" style={{ position: "relative" }}>
                                    <video
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%", // Prevents horizontal overflow
                                            maxHeight: "500px", // You can change this to suit your needs
                                            objectFit: "contain", // Ensures the video maintains aspect ratio
                                            margin: "0 auto", // Centers the video horizontally
                                        }}
                                        controls
                                        src={processedVideoURL}
                                    ></video>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoGuide;
