from flask import Flask, render_template, request, jsonify, send_file
from flask_cors import CORS  # Add this import
from PIL import Image
from io import BytesIO
import os
from esrgan import enhance_image
app = Flask(__name__)
CORS(app)  # Enable CORS

# Get absolute path for static directory
STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static')
UPLOAD_DIR = os.path.join(STATIC_DIR, 'uploads')
PROCESSED_DIR = os.path.join(STATIC_DIR, 'processed_images')

# Create necessary directories
for directory in [UPLOAD_DIR, PROCESSED_DIR]:
    if not os.path.exists(directory):
        os.makedirs(directory)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upscale', methods=['POST'])
def upscale():
    try:
        file = request.files['file']
        model_name = request.form['modelName']
        denoise_strength = float(request.form['denoiseStrength'])
        outscale = int(request.form['outscale'])
        ext = request.form['ext']

        # Save uploaded file
        upload_path = os.path.join(UPLOAD_DIR, file.filename)
        file.save(upload_path)

        # Process the image
        output_image, output_filename = enhance_image(
            upload_path, 
            model_name, 
            denoise_strength, 
            outscale, 
            256, 
            face_enhance=False, 
            ext=ext
        )

        # Save processed image
        processed_path = os.path.join(PROCESSED_DIR, output_filename)
        output_image.save(processed_path)

        # Return URL path for the processed image
        return jsonify({
            'processed_image_url': f'http://localhost:5003/static/processed_images/{output_filename}',
            'success': True
        })

    except Exception as e:
        return jsonify({
            'error': str(e),
            'success': False
        }), 500
if __name__ == '__main__':
     app.run(debug=True,host='0.0.0.0',port=5003)