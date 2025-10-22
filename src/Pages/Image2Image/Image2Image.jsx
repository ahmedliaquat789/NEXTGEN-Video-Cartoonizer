import React, { useState, useRef } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const Image2Image = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [imageURL, setImageURL] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processedImageURL, setProcessedImageURL] = useState(null);
    const [prompt, setPrompt] = useState("");
    const [imageDimensions, setImageDimensions] = useState({ width: 512, height: 512 });
    const [originalDimensions, setOriginalDimensions] = useState(null);
    const fileInputRef = useRef(null);

    const calculateNewDimensions = (width, height) => {
        const MAX_DIM = 1350; // Maximum dimension set to 1500
        
        // If neither dimension exceeds 1500, return original dimensions
        if (width <= MAX_DIM && height <= MAX_DIM) {
            return { width, height };
        }
    
        // Calculate aspect ratio
        const aspectRatio = width / height;
    
        let newWidth, newHeight;
    
        // If width is larger than height
        if (width > height) {
            newWidth = MAX_DIM;
            newHeight = Math.round(MAX_DIM / aspectRatio);
        } else {
            // If height is larger than width
            newHeight = MAX_DIM;
            newWidth = Math.round(MAX_DIM * aspectRatio);
        }
    
        // Scale down proportionally if the other dimension is still too large
        if (newWidth > MAX_DIM) {
            newWidth = MAX_DIM;
            newHeight = Math.round(MAX_DIM / aspectRatio);
        } else if (newHeight > MAX_DIM) {
            newHeight = MAX_DIM;
            newWidth = Math.round(MAX_DIM * aspectRatio);
        }
    
        // Return dimensions as whole numbers
        return {
            width: Math.floor(newWidth),
            height: Math.floor(newHeight)
        };
    };

    // Handle file selection
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
        
        // Create a temporary URL for the image
        const url = URL.createObjectURL(file);
        setImageURL(url);
        
        // Get image dimensions
        const img = new Image();
        img.onload = function() {
            const originalWidth = this.width;
            const originalHeight = this.height;
            
            // Store original dimensions
            setOriginalDimensions({ width: originalWidth, height: originalHeight });
            
            // Calculate new dimensions if needed
            const newDimensions = calculateNewDimensions(originalWidth, originalHeight);
            setImageDimensions(newDimensions);
            
            URL.revokeObjectURL(url); // Clean up the temporary URL
        };
        img.src = url;
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleProcessImage = async () => {
        if (!selectedFile) {
            alert("Please select an image to process.");
            return;
        }

        if (!prompt.trim()) {
            alert("Please enter a prompt describing your desired output.");
            return;
        }

        // Set processing state to true immediately
        setIsProcessing(true);
        setProcessedImageURL(null);

        try {
            const reader = new FileReader();
            
            // Convert the file reading to a Promise
            const base64Image = await new Promise((resolve, reject) => {
                reader.onloadend = () => resolve(reader.result.split(',')[1]);
                reader.onerror = reject;
                reader.readAsDataURL(selectedFile);
            });

            // Prepare request body
            const requestBody = {
                init_images: [base64Image],
                prompt: prompt,
                negative_prompt: "Blurry face, missing facial features, deformed face, asymmetrical eyes, unnatural skin color, bad anatomy, extra limbs, missing eyes, lack of facial depth, distorted facial structure, uneven or misplaced facial elements, inconsistent lighting on face, and artifacts or distortions",
                steps: 20,
                cfg_scale: 30,
                width: imageDimensions.width,
                height: imageDimensions.height,
                denoising_strength: 0.3,
                sampler_name: "DPM++ 2M",
                scheduler: "Automatic",
                seed: -1,
            };

            // Make the API request
            const response = await fetch("http://127.0.0.1:7860/sdapi/v1/img2img", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            if (result.images && result.images.length > 0) {
                const imageData = result.images[0];
                const imageUrl = `data:image/png;base64,${imageData}`;
                setProcessedImageURL(imageUrl);
            } else {
                throw new Error("No image received from the server");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error generating image. Please try again. Error: " + error.message);
        } finally {
            // Set processing state to false after everything is done
            setIsProcessing(false);
        }
    };

    const handleDownload = () => {
        if (processedImageURL) {
            const link = document.createElement("a");
            link.href = processedImageURL;
            link.download = "generated-image.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            alert("No processed image available.");
        }
    };

    return (
        <div className="bg-color-blogs pb-5">
            <div className="PagePadding container">
                <div className="text-center">
                    <br /><br /><br /><br /><br /><br />
                    <h1 className="mt-5">NextGEN Image to Image</h1>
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
                                
                                {/* Prompt input field */}
                                <div className="mb-3">
                                    <textarea
                                        className="form-control"
                                        placeholder="Enter your prompt here..."
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        rows="4"
                                    />
                                </div>
    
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
                                    disabled={!selectedFile || !prompt.trim() || isProcessing}
                                >
                                    {isProcessing ? 'Generating...' : 'Generate Image'}
                                </button>
    
                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={handleDownload}
                                    disabled={!processedImageURL}
                                >
                                    Download Image
                                </button>
    
                                {selectedFile && (
                                    <div className="text-muted">
                                        <div>Image dimensions: {imageDimensions.width} x {imageDimensions.height}</div>
                                        {originalDimensions && imageDimensions.width < originalDimensions.width && (
                                            <div className="small text-info mt-1">
                                                (Automatically resized from {originalDimensions.width} x {originalDimensions.height} to maintain quality)
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
    
                        <div className="col-7 position-relative">
                            {imageURL && !isProcessing && !processedImageURL && (
                                <div className="image-container" style={{ position: "relative" }}>
                                    <img
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%",
                                            maxHeight: "500px",
                                            objectFit: "contain",
                                            margin: "0 auto",
                                        }}
                                        alt="Original"
                                        src={imageURL}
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
                                        Generating Image...
                                    </span>
                                </div>
                            )}
    
                            {processedImageURL && (
                                <div className="image-container" style={{ position: "relative" }}>
                                    <img
                                        className="my-5"
                                        style={{
                                            maxWidth: "100%",
                                            maxHeight: "500px",
                                            objectFit: "contain",
                                            margin: "0 auto",
                                        }}
                                        alt="Generated"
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

export default Image2Image;