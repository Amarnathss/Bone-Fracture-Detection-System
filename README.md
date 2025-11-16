# Bone Fracture Detection System

An AI-powered web application for automated detection and analysis of bone fractures in X-ray images using deep learning and computer vision.

## 🎯 Project Overview

This system uses Detectron2 (Facebook AI Research) for object detection to identify and classify different types of bone fractures from medical X-ray images. The application features a Flask REST API backend and a modern React frontend with real-time image analysis capabilities.

## 🏗️ Architecture

```
major project/
├── backend/          # Flask API + Detectron2 Model
├── frontend/         # React + Vite Application
└── .venv/           # Python Virtual Environment
```

### Technology Stack

**Backend:**
- Python 3.x
- Flask (REST API)
- Detectron2 (Object Detection)
- PyTorch (Deep Learning Framework)
- OpenCV (Image Processing)
- Flask-CORS (Cross-Origin Resource Sharing)

**Frontend:**
- React 19.1.1
- Vite 7.1.5
- Tailwind CSS 3.4.17
- Axios (HTTP Client)
- React Router DOM 7.8.2
- React Icons 5.5.0

## 🦴 Fracture Detection Categories

The model detects **8 different categories** of bone fractures:

| ID | Category | Description |
|----|----------|-------------|
| 0 | Bones | General bone structure |
| 1 | Elbow Positive | Elbow fractures |
| 2 | Fingers Positive | Finger fractures |
| 3 | Forearm Fracture | Forearm bone fractures |
| 4 | Humerus | Humerus bone (upper arm) |
| 5 | Humerus Fracture | Humerus fractures |
| 6 | Shoulder Fracture | Shoulder fractures |
| 7 | Wrist Positive | Wrist fractures |

## 📊 Dataset Information

- **Source**: Roboflow (Bone Fracture Detection Dataset v4)
- **License**: CC BY 4.0
- **Format**: COCO JSON
- **Total Images**: 517 X-ray images
- **Total Annotations**: 2,388 fracture annotations
- **Splits**:
  - Training: 2,088 annotations
  - Validation: 348 images, 204 annotations
  - Test: 169 images, 96 annotations

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 20.19+ or 22.12+
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd "C:\Users\AMAR\Desktop\major project"
   ```

2. **Set up the Backend**
   ```bash
   # Activate virtual environment
   .\.venv\Scripts\Activate.ps1

   # Navigate to backend
   cd backend

   # Install dependencies (if needed)
   pip install -r requirements.txt
   ```

3. **Set up the Frontend**
   ```bash
   # Navigate to frontend
   cd ..\frontend

   # Install dependencies
   npm install
   ```

## ▶️ Running the Application

### Start Backend Server

```bash
# From project root with activated venv
cd backend
python server.py
```

The Flask API will run on: **http://127.0.0.1:5000**

### Start Frontend Development Server

```bash
# From project root
cd frontend
npm run dev
```

The React app will run on: **http://localhost:5173**

### Access the Application

Open your browser and navigate to: **http://localhost:5173**

## 📁 Project Structure

```
major project/
│
├── backend/
│   ├── server.py                 # Flask API server
│   ├── model.py                  # Detectron2 model inference
│   ├── train.py                  # Model training script
│   ├── cfg.pkl                   # Model configuration
│   ├── requirements.txt          # Python dependencies
│   ├── output/
│   │   └── model_final.pth      # Trained model weights
│   └── data/
│       ├── images/              # X-ray image dataset (517 images)
│       ├── labels/              # YOLO format labels
│       ├── train_annotations.coco.json
│       ├── test_annotations.coco.json
│       ├── valid_annotations.coco.json
│       ├── data.yaml            # Dataset configuration
│       └── README.dataset.txt   # Dataset documentation
│
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/              # Page components
│   │   ├── styles/             # CSS styles
│   │   └── data/               # Static data
│   ├── package.json            # Node dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.ts      # Tailwind CSS config
│   └── next.config.ts          # Next.js config
│
└── .venv/                      # Python virtual environment
```

## 🔧 API Endpoints

### POST `/fracture_model`
Analyzes X-ray images for fracture detection.

**Request:**
```json
{
  "image": "base64_encoded_image_string"
}
```

**Response:**
```json
{
  "predictions": [
    {
      "category": "elbow positive",
      "confidence": 0.95,
      "bbox": [x, y, width, height]
    }
  ]
}
```

## 🎨 Features

- **Real-time Fracture Detection**: Upload X-ray images and get instant fracture analysis
- **Multiple Fracture Types**: Detects 8 different categories of bone fractures
- **Visual Annotations**: Displays bounding boxes and labels on detected fractures
- **Confidence Scores**: Shows detection confidence for each prediction
- **Responsive UI**: Modern, mobile-friendly interface built with React and Tailwind CSS
- **REST API**: Scalable Flask backend for easy integration

## 📝 Model Information

- **Architecture**: Detectron2 (Faster R-CNN or Mask R-CNN)
- **Framework**: PyTorch
- **Training Data**: 517 annotated X-ray images
- **Input**: X-ray images (various sizes, normalized to 512px)
- **Output**: Bounding boxes, class labels, confidence scores
- **Model File**: `backend/output/model_final.pth`

## 🔬 Training the Model

To retrain the model with new data:

```bash
cd backend
python train.py
```

The training script uses the COCO format annotations in the `data/` directory.

## 🛠️ Development

### Backend Development
```bash
# Activate venv
.\.venv\Scripts\Activate.ps1

# Run Flask in debug mode (already enabled in server.py)
cd backend
python server.py
```

### Frontend Development
```bash
cd frontend
npm run dev
```

### Build for Production

**Frontend:**
```bash
cd frontend
npm run build
```

## 📦 Dependencies

### Backend (Python)
- torch >= 1.9.0
- torchvision >= 0.10.0
- detectron2 >= 0.6
- flask >= 2.0.0
- flask-cors >= 3.0.0
- opencv-python >= 4.5.0
- numpy >= 1.21.0
- pillow >= 8.0.0

### Frontend (Node.js)
- react: 19.1.1
- react-dom: 19.1.1
- vite: 7.1.5
- axios: 1.12.0
- tailwindcss: 3.4.17
- react-router-dom: 7.8.2
- react-icons: 5.5.0

## 🐛 Troubleshooting

### Backend Issues

**ModuleNotFoundError: No module named 'detectron2'**
```bash
# Ensure virtual environment is activated
.\.venv\Scripts\Activate.ps1
pip install detectron2
```

**Model file not found**
- Ensure `backend/output/model_final.pth` exists
- If missing, run training script or download pre-trained model

### Frontend Issues

**Node.js version warning**
- Upgrade to Node.js 20.19+ or 22.12+
- Download from https://nodejs.org/

**CORS errors**
- Ensure Flask-CORS is properly configured
- Check backend is running on port 5000

## 📄 License

- **Project Code**: [Your License Here]
- **Dataset**: CC BY 4.0 (Roboflow Bone Fracture Detection Dataset)

## 🙏 Acknowledgments

- Dataset provided by Roboflow
- Detectron2 by Facebook AI Research (FAIR)
- React and Vite communities
- Open-source contributors

## 👥 Authors

[Your Name/Team Name]

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Contact: [Your Contact Information]

## 🔮 Future Enhancements

- [ ] Add user authentication and patient management
- [ ] Implement image history and comparison features
- [ ] Export analysis reports as PDF
- [ ] Support for DICOM medical image format
- [ ] Multi-view X-ray analysis
- [ ] Integration with hospital PACS systems
- [ ] Mobile application development
- [ ] Real-time collaborative diagnosis features

---

**Note**: This is a medical imaging research project. Always consult qualified healthcare professionals for actual medical diagnoses.
