import React, { useState, useRef } from "react";
import ClipLoader from "react-spinners/ClipLoader"; // Import the spinner from react-spinners

const ImageUpscaling = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [videoURL, setVideoURL] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processedImageURL, setProcessedImageURL] = useState(null);  // Store processed image URL
    const fileInputRef = useRef(null);

    // Handle file selection
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
        setVideoURL(URL.createObjectURL(file));
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleProcessImage = async () => {
        if (!selectedFile) {
            alert("Please select a file to process.");
            return;
        }

        setIsProcessing(true);
        setProcessedImageURL(null); // Reset processed image

        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("modelName", "RealESRGAN_x4plus");
        formData.append("denoiseStrength", "0.5");
        formData.append("outscale", "4");
        formData.append("ext", "png");

        try {
            const response = await fetch("http://localhost:5003/upscale", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();
            
            if (result.success) {
                console.log("Processed image URL:", result.processed_image_url);
                setProcessedImageURL(result.processed_image_url);
            } else {
                console.error("Error:", result.error);
                alert("Error processing image: " + result.error);
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error processing image. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };


    const handleDownload = () => {
        if (processedImageURL) {
            try {
                // Create a fetch request from the data URL
                fetch(processedImageURL)
                    .then(res => res.blob())
                    .then(blob => {
                        // Create blob URL
                        const url = window.URL.createObjectURL(blob);
                        
                        // Create link element
                        const link = document.createElement('a');
                        link.href = url;
                        
                        // Generate filename with timestamp
                        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                        link.download = `upscaled-image-${timestamp}.png`;
                        
                        // Trigger download
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        
                        // Cleanup
                        window.URL.revokeObjectURL(url);
                    })
                    .catch(error => {
                        console.error('Download error:', error);
                        alert('Error downloading image. Please try again.');
                    });
            } catch (error) {
                console.error('Download error:', error);
                alert('Error downloading image. Please try again.');
            }
        } else {
            alert("No processed image available to download.");
        }
    };

    return (
        <div className="bg-color-blogs pb-5">
            <div className="PagePadding container">
                <div className="text-center">
                    <br /><br /><br /><br /><br /><br />
                    <h1 className="mt-5">NextGEN Image Upscaler</h1>
                    <div className="row">
                        <div className="col-3">
                            <div className="d-flex flex-column flex-wrap mt-5 gap-2">
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleFileChange}
                                />
                                
                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleUploadClick}
                                >
                                    Upload Image
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleProcessImage}
                                >
                                    Process Image
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleDownload}
                                >
                                    Download Image
                                </button>
                            </div>
                        </div>

                        <div className="col-7 position-relative">
                            {videoURL && !isProcessing && !processedImageURL && (
                                <div className="image-container" style={{ position: "relative" }}>
                                    <img
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%", // Prevents horizontal overflow
                                            maxHeight: "500px", // Adjust height to fit your layout
                                            objectFit: "contain", // Ensures the image maintains its aspect ratio
                                            margin: "0 auto", // Centers the image horizontally
                                        }}
                                        alt="Uploaded"
                                        src={videoURL}
                                    />
                                </div>
                            )}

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

                            {processedImageURL && (
                                <div className="image-container" style={{ position: "relative" }}>
                                    <img
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%", // Prevents horizontal overflow
                                            maxHeight: "500px", // Adjust height to fit your layout
                                            objectFit: "contain", // Ensures the image maintains its aspect ratio
                                            margin: "0 auto", // Centers the image horizontally
                                        }}
                                        alt="Processed"
                                        src={processedImageURL}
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

export default ImageUpscaling;
