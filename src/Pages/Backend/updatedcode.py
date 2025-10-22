import cv2
import os
import base64
import requests
import numpy as np
import moviepy.editor as mp
import librosa
from scipy.io.wavfile import write

def get_next_user_id(base_dir="uploads"):
    """Automatically determine the next user ID based on existing folders."""
    if not os.path.exists(base_dir):
        os.makedirs(base_dir)
        return 1  # First user
    
    existing_users = [
        int(folder.split("_")[1]) for folder in os.listdir(base_dir)
        if folder.startswith("user_") and folder.split("_")[1].isdigit()
    ]
    
    if existing_users:
        return max(existing_users) + 1
    else:
        return 1  # No users exist yet

def create_user_directories(user_id, upload_count):
    """Create directories for each upload in a user's folder."""
    base_dir = "uploads"
    user_dir = os.path.join(base_dir, f"user_{user_id}", f"upload_{upload_count}")
    frames_dir = os.path.join(user_dir, "frames")
    generated_frames_dir = os.path.join(user_dir, "generated_frames")
    audio_dir = os.path.join(user_dir, "audio")

    os.makedirs(frames_dir, exist_ok=True)
    os.makedirs(generated_frames_dir, exist_ok=True)
    os.makedirs(audio_dir, exist_ok=True)
    
    return frames_dir, generated_frames_dir, audio_dir, user_dir

def extract_frames(video_path, output_dir):
    """Extract frames from video and save them to the specified directory."""
    cap = cv2.VideoCapture(video_path)
    frame_count = 0
    
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        frame_path = os.path.join(output_dir, f'frame_{frame_count:04d}.png')
        cv2.imwrite(frame_path, frame)
        frame_count += 1

    cap.release()
    print(f"Extracted {frame_count} frames")

def extract_audio_from_video(input_video_path, audio_dir):
    """Extracts audio from a video file and saves it if available."""
    video = mp.VideoFileClip(input_video_path)
    if video.audio is None:
        print("No audio track found in the video.")
        return None, None, None  # No audio found, return None
    
    audio = video.audio
    audio_path = os.path.join(audio_dir, "original_audio.wav")
    audio.write_audiofile(audio_path, codec='pcm_s16le', fps=16000)
    
    # Load the audio using librosa for processing
    audio_data, sample_rate = librosa.load(audio_path, sr=16000)
    return audio_data, sample_rate, audio_path

def add_reverb(audio, sample_rate, reverb_amount=0.1):
    """Adds a simple reverb effect to the audio."""
    impulse_response = np.random.randn(int(sample_rate * 0.1)) * reverb_amount  # Short impulse response
    return np.convolve(audio, impulse_response, mode='same')  # Convolve for reverb effect

def cartoonize_audio(audio_data, sample_rate, pitch_factor=2.0, speed_factor=1, reverb_amount=0.1):
    """Processes audio to give it a cartoonish effect."""
    # 1. Pitch shifting
    pitched_audio = librosa.effects.pitch_shift(audio_data, n_steps=pitch_factor, sr=sample_rate)
    
    # 2. Speed adjustment
    cartoon_audio = librosa.effects.time_stretch(pitched_audio, rate=speed_factor)

    # 3. Reverb
    cartoon_audio = add_reverb(cartoon_audio, sample_rate, reverb_amount)

    return cartoon_audio

def save_audio(output_audio_path, audio_data, sample_rate):
    """Saves the processed audio to a file."""
    write(output_audio_path, sample_rate, audio_data.astype(np.float32))

def send_to_stable_diffusion(image_path, api_url, width, height):
    """Send an image to Stable Diffusion for processing."""
    with open(image_path, "rb") as image_file:
        image_base64 = base64.b64encode(image_file.read()).decode("utf-8")
    
    payload = {
        "prompt": "masterpiece, disney style, high quality , 3d cartoon, modern disney style",
        "negative_prompt": "Blurry face, missing facial features, deformed face, asymmetrical eyes, unnatural skin color, bad anatomy, extra limbs, missing eyes, lack of facial depth, distorted facial structure, uneven or misplaced facial elements, inconsistent lighting on face, and artifacts or distortions",
        "sampler_name": "DPM++ 2M",
        "scheduler": "Automatic",
        "inpainting_fill": 0,
        "steps": 20,
        "width": width,
        "height": height,
        "cfg_scale": 30,
        "denoising_strength": 0.3,
        "send_images": True,
        "save_images": False,
        "seed": 3034470015,
        "init_images": [image_base64]
    }
    
    response = requests.post(api_url, json=payload)
    result = response.json()
    
    if 'images' in result:
        img_data = base64.b64decode(result['images'][0])
        return img_data
    else:
        print("Error: No images returned from Stable Diffusion.")
        return None

def create_video_from_frames(frame_dir, output_video_path, fps, duration):
    """Combine frames into a video matching the specified duration."""
    frame_list = sorted([f for f in os.listdir(frame_dir) if f.endswith('.png')])
    first_frame = cv2.imread(os.path.join(frame_dir, frame_list[0]))
    height, width, layers = first_frame.shape
    num_frames = int(fps * duration)
    video = cv2.VideoWriter(output_video_path, cv2.VideoWriter_fourcc(*'mp4v'), fps, (width, height))
    
    for i in range(num_frames):
        frame_file = frame_list[i % len(frame_list)]
        frame_path = os.path.join(frame_dir, frame_file)
        frame = cv2.imread(frame_path)
        video.write(frame)

    video.release()
    print(f"Video saved as {output_video_path}")

def process_video(video_path, api_url, upload_count=1, apply_voice_model=True):
    # Get the next available user ID
    user_id = get_next_user_id()
    
    # Create directories for the user and upload count
    frames_dir, generated_frames_dir, audio_dir, user_dir = create_user_directories(user_id, upload_count)
    
    # Extract audio from the video (if available)
    audio_data, sample_rate, audio_path = extract_audio_from_video(video_path, audio_dir)
        
    # Check if audio exists and if the user wants to apply the voice model
    if audio_data is not None and apply_voice_model:
        # Cartoonize the audio
        cartoon_audio = cartoonize_audio(audio_data, sample_rate)
        cartoon_audio_path = os.path.join(audio_dir, "cartoon_audio.wav")
        save_audio(cartoon_audio_path, cartoon_audio, sample_rate)
    else:
        # No audio processing if audio is unavailable or apply_voice_model is False
        cartoon_audio_path = None
        print("Skipping audio processing.")

    # Extract frames from the video
    extract_frames(video_path, frames_dir)
    
    # Get video properties
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    original_width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    original_height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT)) 
    cap.release()

    # Calculate width and height for processing
    width, height = original_width , original_height

    # Process each frame through Stable Diffusion
    frame_files = sorted(os.listdir(frames_dir))
    for frame_file in frame_files:
        frame_path = os.path.join(frames_dir, frame_file)
        generated_image = send_to_stable_diffusion(frame_path, api_url, width, height)
        
        if generated_image:
            generated_frame_path = os.path.join(generated_frames_dir, f'generated_{frame_file}')
            with open(generated_frame_path, "wb") as f:
                f.write(generated_image)

    # Determine video duration from frame count or audio length if available
    duration = (len(audio_data) / sample_rate) if audio_data is not None else len(frame_files) / fps

    # Create video from generated frames
    output_video_path = os.path.join(user_dir, "output_video.mp4")
    create_video_from_frames(generated_frames_dir, output_video_path, fps, duration)

    # Combine cartoonized audio with video, if audio is available
    final_video = mp.VideoFileClip(output_video_path)
    if cartoon_audio_path:
        final_video = final_video.set_audio(mp.AudioFileClip(cartoon_audio_path))
    
    final_video_path = os.path.join(user_dir, "final_output_video.mp4")
    final_video.write_videofile(final_video_path, codec='libx264')
    print(f"Final video saved as {final_video_path}")
