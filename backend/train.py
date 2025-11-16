import torch, detectron2
from detectron2.utils.logger import setup_logger
setup_logger()

import os

# Change to the script's directory to ensure relative paths work
script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)

# importing detectron2 utilities
from detectron2 import model_zoo
from detectron2.engine import DefaultPredictor
from detectron2.config import get_cfg

SEED = 9
THRESHOLD = 0.3

# Creating coco instances with fixed dataset files
from detectron2.data.datasets import register_coco_instances

# Register datasets with proper paths pointing to the fixed COCO files and correct image directories
register_coco_instances("bone_fractures_train", {},
                        "data/train_annotations_fixed.coco.json",
                        "data/train/images")

register_coco_instances("bone_fractures_valid", {},
                        "data/valid_annotations_fixed.coco.json", 
                        "data/valid/images")

register_coco_instances("bone_fractures_test", {},
                        "data/test_annotations_fixed.coco.json",
                        "data/test/images")

from detectron2.engine import DefaultTrainer

# constants for training detectron2 model
EPOCHS = 1800
NUM_CLASSES = 7  # Updated to match the 7 fracture categories
BASE_LR = 0.001

# Detectron2 Configuration - Using smaller R50 model for RTX 3050 4GB VRAM
cfg = get_cfg()
cfg.merge_from_file(model_zoo.get_config_file("COCO-Detection/faster_rcnn_R_50_FPN_3x.yaml")) # Smaller RCNN model
cfg.DATASETS.TRAIN = ("bone_fractures_train",)
cfg.DATASETS.TEST = ()
cfg.DATALOADER.NUM_WORKERS = 0  # Set to 0 for Windows to avoid multiprocessing issues
cfg.MODEL.WEIGHTS = model_zoo.get_checkpoint_url("COCO-Detection/faster_rcnn_R_50_FPN_3x.yaml")
cfg.SOLVER.IMS_PER_BATCH = 2  # Reduced batch size for 4GB GPU
cfg.SOLVER.BASE_LR = BASE_LR  
cfg.SOLVER.MAX_ITER = EPOCHS    
cfg.MODEL.ROI_HEADS.BATCH_SIZE_PER_IMAGE = 256  # Reduced for memory efficiency
cfg.MODEL.ROI_HEADS.NUM_CLASSES = NUM_CLASSES

# Configure for GPU with memory optimizations
cfg.MODEL.DEVICE = "cuda"  # Use GPU for training

# Additional memory optimizations for 4GB GPU
cfg.INPUT.MIN_SIZE_TRAIN = (480, 512, 544, 576, 608, 640)  # Smaller input sizes
cfg.INPUT.MAX_SIZE_TRAIN = 800  # Reduced from default 1333
cfg.INPUT.MIN_SIZE_TEST = 640
cfg.INPUT.MAX_SIZE_TEST = 800

os.makedirs(cfg.OUTPUT_DIR, exist_ok=True)

if __name__ == '__main__':
    # training model with GPU - RCNN
    trainer = DefaultTrainer(cfg) 
    trainer.resume_or_load(resume=False)
    trainer.train()

    # Saving the model
    cfg.MODEL.WEIGHTS = os.path.join(cfg.OUTPUT_DIR, "model_final.pth")  
    cfg.MODEL.ROI_HEADS.SCORE_THRESH_TEST = THRESHOLD

    # Saving Configuration with Pickle
    import pickle
    with open("cfg.pkl", "wb") as f:
        pickle.dump(cfg, f)