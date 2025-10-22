from flask import Flask, request, jsonify, send_file, send_from_directory
from flask_cors import CORS
import os
from ESRGAN_Video import run
import argparse
import shutil

app = Flask(__name__)
CORS(app)

# Get absolute path for static directory
STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static')
UPLOAD_DIR = os.path.join(STATIC_DIR, 'uploads')
PROCESSED_DIR = os.path.join(STATIC_DIR, 'processed_videos')

# Create necessary directories
for directory in [UPLOAD_DIR, PROCESSED_DIR]:
    if not os.path.exists(directory):
        os.makedirs(directory)

# Add route to serve static files
@app.route('/static/<path:filename>')
def serve_static(filename):
    return send_from_directory(STATIC_DIR, filename)

@app.route('/upload', methods=['POST'])
def upload_video():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400

        video_file = request.files['file']
        if video_file.filename == '':
            return jsonify({'error': 'No file selected'}), 400

        # Save the uploaded video
        video_path = os.path.join(UPLOAD_DIR, video_file.filename)
        video_file.save(video_path)

        # Create arguments for ESRGAN processing
        args = argparse.Namespace(
            input=video_path,
            model_name='realesr-animevideov3',
            output=PROCESSED_DIR,
            denoise_strength=0.5,
            suffix='enhanced',
            outscale=2.0,
            tile=0,
            tile_pad=10,
            pre_pad=10,
            face_enhance=False,
            fp32=False,
            extract_frame_first=False,
            num_process_per_gpu=1,
            ffmpeg_bin='ffmpeg',
            fps=None
        )

        # Process the video
        run(args)

        # Get the processed video filename
        video_name = os.path.splitext(os.path.basename(video_path))[0]
        processed_video = f"{video_name}_enhanced.mp4"
        processed_video_path = os.path.join(PROCESSED_DIR, processed_video)

        # Verify the processed video exists
        if not os.path.exists(processed_video_path):
            raise Exception("Processed video file not found")

        # Return the URL for the processed video
        return jsonify({
            'success': True,
            'video_url': f'http://localhost:5001/static/processed_videos/{processed_video}'
        })

    except Exception as e:
        print(f"Error processing video: {str(e)}")  # Server-side logging
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

    finally:
        # Cleanup: remove uploaded video after processing
        try:
            if os.path.exists(video_path):
                os.remove(video_path)
        except Exception as e:
            print(f"Error cleaning up uploaded file: {str(e)}")

@app.route('/download/<path:filename>')
def download_file(filename):
    try:
        return send_from_directory(
            PROCESSED_DIR,
            filename,
            as_attachment=True
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 404

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)