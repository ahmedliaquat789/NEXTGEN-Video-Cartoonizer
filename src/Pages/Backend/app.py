from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename
from updatedcode import process_video

app = Flask(__name__)
CORS(app)

# Configure upload folder
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/upload', methods=['POST'])
def upload_video():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if file:
        filename = secure_filename(file.filename)
        video_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(video_path)

        try:
            # Process the video
            user_id = 1  # You can modify this based on your user management
            upload_count = 1
            process_video(video_path, 'http://127.0.0.1:7860/sdapi/v1/img2img', upload_count)

            # Get the processed video path
            processed_video_path = os.path.join(
                app.config['UPLOAD_FOLDER'],
                f'user_{user_id}',
                f'upload_{upload_count}',
                'final_output_video.mp4'
            )

            # Create a URL for the processed video
            video_url = f'http://localhost:5002/video/{user_id}/{upload_count}/final_output_video.mp4'

            return jsonify({
                'success': True,
                'message': 'Video processed successfully',
                'video_url': video_url
            })

        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500

    return jsonify({'error': 'Invalid file'}), 400

# Add a route to serve the processed videos
@app.route('/video/<user_id>/<upload_count>/<filename>')
def serve_video(user_id, upload_count, filename):
    video_path = os.path.join(
        app.config['UPLOAD_FOLDER'],
        f'user_{user_id}',
        f'upload_{upload_count}',
        filename
    )
    return send_file(video_path, mimetype='video/mp4')

if __name__ == '__main__':
    app.run(debug=True,host='0.0.0.0',port=5002)