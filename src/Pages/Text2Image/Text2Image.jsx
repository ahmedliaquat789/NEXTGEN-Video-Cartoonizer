import React, { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import "./Text2Image.css";

const Text2Image = () => {
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState(null);
    const [error, setError] = useState(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError("Please enter a description");
            return;
        }

        setIsGenerating(true);
        setError(null);
        setGeneratedImage(null);

        try {
            const response = await fetch("http://127.0.0.1:7860/sdapi/v1/txt2img", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify({
                    prompt: prompt,
                    negative_prompt: "blurry, bad quality, distorted, deformed, ugly, bad anatomy",
                    steps: 20,
                    width: 512,
                    height: 512,
                    cfg_scale: 7,
                    sampler_name: "DPM++ 2M Karras",
                    batch_size: 1,
                    n_iter: 1,
                    seed: -1,
                    enable_hr: false,
                    denoising_strength: 0.7,
                    restore_faces: true,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log("API Response:", data);

            if (data.images && data.images[0]) {
                setGeneratedImage(`data:image/png;base64,${data.images[0]}`);
            } else {
                throw new Error("No image data received from the API");
            }
        } catch (error) {
            console.error("Detailed error:", error);
            setError(error.message || "Error generating image. Please check if the Stable Diffusion API is running.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownload = () => {
        if (generatedImage) {
            const link = document.createElement("a");
            link.href = generatedImage;
            link.download = `generated-image-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div className="bg-color-blogs min-vh-100 pb-5">
            <div className="container">
                <div className="text-center">
                    <br /><br /><br /><br />
                    <h1 className="pt-5 mb-4">Text to Image</h1>
                    
                    {/* Input Section */}
                    <div className="row justify-content-center mb-4">
                        <div className="col-md-8">
                            <div className="input-group custom-input-group">
                                <input
                                    type="text"
                                    className="form-control form-control-lg neon-input"
                                    placeholder="Enter your image description..."
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    disabled={isGenerating}
                                />
                                <button
                                    className="btn btn-primary neon-button"
                                    onClick={handleGenerate}
                                    disabled={isGenerating || !prompt.trim()}
                                >
                                    {isGenerating ? "Generating..." : "Generate"}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="alert alert-danger mx-auto mb-4" style={{ maxWidth: "800px" }}>
                            {error}
                        </div>
                    )}

                    {/* Loading Spinner */}
                    {isGenerating && (
                        <div className="text-center my-4">
                            <ClipLoader size={50} color={"#123abc"} loading={isGenerating} />
                            <p className="mt-2">Generating your image...</p>
                        </div>
                    )}

                    {/* Generated Image Section */}
                    {generatedImage && (
                        <div className="row justify-content-center">
                            <div className="col-md-8">
                                <div className="card shadow">
                                    <div className="card-body">
                                        <img
                                            src={generatedImage}
                                            alt="Generated"
                                            className="img-fluid rounded"
                                            style={{ maxWidth: "100%", height: "auto" }}
                                        />
                                    </div>
                                </div>
                                <button
                                    className="btn btn-success mt-3 neon-button"
                                    onClick={handleDownload}
                                >
                                    Download Image
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Text2Image;