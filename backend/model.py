# import random
import torch, detectron2
from detectron2.utils.logger import setup_logger
setup_logger()
print("detectron2 version:", detectron2.__version__)

import os

# Change to the script's directory to ensure relative paths work
script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)

# Detectron2 core libraries
from detectron2 import model_zoo
from detectron2.engine import DefaultPredictor
from detectron2.config import get_cfg

# Visualization & Utility libraries
import cv2
from detectron2.utils.visualizer import Visualizer
from detectron2.data import MetadataCatalog
from detectron2.utils.visualizer import ColorMode
import numpy as np
import base64
import io
from PIL import Image

# Creating coco instances
from detectron2.data.datasets import register_coco_instances

# class name constants, first empty string is for index fix (starts at 1 with Visualizer)
class_names = ['', 'elbow positive', 'fingers positive', 'forearm fracture', 'humerus fracture', 'humerus', 'shoulder fracture', 'wrist positive']

# registering COCO annotations + Metadata classes - updated to match our fixed dataset
register_coco_instances("bone_fractures_train", {},
                        "data/train_annotations_fixed.coco.json",
                        "data/images")
MetadataCatalog.get("bone_fractures_train").thing_classes = class_names

# # Trained Configuration import from saved file (model_final.pth) + Settings
# trained_cfg = get_cfg()
# trained_cfg.merge_from_file(model_zoo.get_config_file("COCO-Detection/faster_rcnn_X_101_32x8d_FPN_3x.yaml"))

# trained_cfg.MODEL.ROI_HEADS.NUM_CLASSES = 8
# trained_cfg.MODEL.ROI_HEADS.BATCH_SIZE_PER_IMAGE = 512
# trained_cfg.MODEL.ROI_HEADS.SCORE_THRESH_TEST = 0.3
# trained_cfg.MODEL.WEIGHTS = "./output/model_final.pth"
# Use CPU for inference
import pickle
trained_cfg = pickle.load(open('cfg.pkl', 'rb'))
trained_cfg.MODEL.DEVICE = "cpu"  # Use CPU for inference

predictor = DefaultPredictor(trained_cfg)

# taking base64 image data to cv2 parsable image
def data_uri_to_cv2_img(uri):
    encoded_data = uri.split(',')[1]
    nparr = np.frombuffer(base64.b64decode(encoded_data), np.uint8)

    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    return img

def fracture_detection(data):
    img = data_uri_to_cv2_img(data["imgdata"])
    outputs = predictor(img)
    v = Visualizer(img[:, :, ::-1], metadata=MetadataCatalog.get('bone_fractures_train'), scale=1, instance_mode=ColorMode.IMAGE_BW)
    out = v.draw_instance_predictions(outputs["instances"].to("cpu"))  # Move to CPU only for visualization
    
    # VisImage output to base64 image data for returning to frontend
    img_bgr = out.get_image()
    img_rgb = img_bgr[:, :, ::-1]
    pil_image = Image.fromarray(img_rgb)
    buffered = io.BytesIO()
    pil_image.save(buffered, format="PNG")

    img_base64 = base64.b64encode(buffered.getvalue()).decode('utf-8') # finalized base64 data

    return {
        "img": img_base64,
        "scores": outputs["instances"].get_fields()["scores"].to("cpu").tolist(), # confidence scores moved from GPU to CPU
        "classes": outputs["instances"].get_fields()["pred_classes"].to("cpu").tolist() # fracture types moved from GPU to CPU
    }