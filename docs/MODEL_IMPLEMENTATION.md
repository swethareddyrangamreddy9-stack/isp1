# Disease Detection Model Implementation

## Dataset

Use the PlantVillage dataset for supervised image classification. Recommended classes for the contest demo:

- Tomato Early Blight
- Tomato Late Blight
- Tomato Leaf Mold
- Rice Bacterial Leaf Blight
- Cotton Leaf Curl Virus
- Chilli Leaf Curl
- Healthy Leaf

## Training Approach

1. Clean and split PlantVillage images into train, validation, and test folders.
2. Apply augmentation: random rotation, crop, brightness, horizontal flip, and mild blur.
3. Train a compact CNN such as MobileNetV3, EfficientNet-B0, ResNet50, or YOLO classification.
4. Export to TensorFlow Lite or TorchScript for fast backend inference.
5. Calibrate confidence scores and document limitations for low-quality images.

## Backend Integration

Replace the demo logic in `backend/app/services/disease_detector.py` with:

```python
interpreter = tf.lite.Interpreter(model_path=settings.model_path)
interpreter.allocate_tensors()
```

Then preprocess the uploaded PIL image to the model input size, run inference, map label index to disease name, and return the existing `DiseaseDetectionResult` schema.

## Affected Region

For competition visuals, add a YOLOv8 segmentation model trained on lesion masks or weakly labeled bounding boxes. The response already supports normalized bounding boxes in `affected_regions`.
