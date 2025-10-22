import React, { useState, useRef } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const VideoUpscaling = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [videoURL, setVideoURL] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processedVideoURL, setProcessedVideoURL] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
        setVideoURL(URL.createObjectURL(file));
        setProcessedVideoURL(null); // Reset processed video when new file is selected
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
        setProcessedVideoURL(null);

        try {
            const formData = new FormData();
            formData.append("file", selectedFile);

            const response = await fetch("http://localhost:5001/upload", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                setProcessedVideoURL(result.video_url);
                console.log("Processed video URL:", result.video_url);
            } else {
                throw new Error(result.error || "Failed to process video");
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
            try {
                // Create a fetch request from the video URL
                fetch(processedVideoURL)
                    .then(res => res.blob())
                    .then(blob => {
                        // Create blob URL
                        const url = window.URL.createObjectURL(blob);
                        
                        // Create link element
                        const link = document.createElement('a');
                        link.href = url;
                        
                        // Generate filename with timestamp
                        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                        link.download = `upscaled-video-${timestamp}.mp4`;
                        
                        // Trigger download
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        
                        // Cleanup
                        window.URL.revokeObjectURL(url);
                    })
                    .catch(error => {
                        console.error('Download error:', error);
                        alert('Error downloading video. Please try again.');
                    });
            } catch (error) {
                console.error('Download error:', error);
                alert('Error downloading video. Please try again.');
            }
        } else {
            alert("No processed video available to download.");
        }
    };

    return (
        <div className="bg-color-blogs pb-5">
            <div className="PagePadding container">
                <div className="text-center">
                    <h1 className="mt-5">NextGEN Video Upscaler</h1>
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
                                    disabled={!selectedFile || isProcessing}
                                >
                                    {isProcessing ? 'Processing...' : 'Process Video'}
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleDownload}
                                    disabled={!processedVideoURL}
                                >
                                    Download Video
                                </button>
                            </div>
                        </div>

                        <div className="col-7 position-relative">
                            {videoURL && !isProcessing && !processedVideoURL && (
                                <div className="video-container" style={{ position: "relative" }}>
                                    <video
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%",
                                            maxHeight: "500px",
                                            objectFit: "contain",
                                            margin: "0 auto",
                                        }}
                                        controls
                                        src={videoURL}
                                    />
                                </div>
                            )}

                            {/* Processing Spinner */}
                            {isProcessing && (
                                <div
                                    style={{
                                        position: "fixed",
                                        top: "50%",
                                        left: "50%",
                                        transform: "translate(-50%, -50%)",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "rgba(0, 0, 0, 0.7)",
                                        padding: "30px",
                                        borderRadius: "15px",
                                        zIndex: 1000,
                                        gap: "15px"
                                    }}
                                >
                                    <ClipLoader 
                                        size={60} 
                                        color={"#ffffff"} 
                                        loading={true} 
                                        speedMultiplier={0.7}
                                    />
                                    <span style={{ 
                                        color: "white", 
                                        marginTop: "10px",
                                        fontSize: "16px",
                                        fontWeight: "500"
                                    }}>
                                        Processing Video...
                                    </span>
                                </div>
                            )}

                            {processedVideoURL && (
                                <div className="video-container" style={{ position: "relative" }}>
                                    <video
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%",
                                            maxHeight: "500px",
                                            objectFit: "contain",
                                            margin: "0 auto",
                                        }}
                                        controls
                                        src={processedVideoURL}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoUpscaling;