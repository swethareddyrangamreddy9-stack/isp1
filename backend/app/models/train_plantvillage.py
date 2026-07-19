"""Reference PlantVillage training script.

Run after arranging the dataset as:
data/plantvillage/train/<class_name>/*.jpg
data/plantvillage/val/<class_name>/*.jpg
"""

from pathlib import Path


def main() -> None:
    import tensorflow as tf

    image_size = (224, 224)
    batch_size = 32
    data_root = Path("data/plantvillage")
    train_ds = tf.keras.utils.image_dataset_from_directory(
        data_root / "train",
        image_size=image_size,
        batch_size=batch_size,
        label_mode="categorical",
    )
    val_ds = tf.keras.utils.image_dataset_from_directory(
        data_root / "val",
        image_size=image_size,
        batch_size=batch_size,
        label_mode="categorical",
    )
    class_names = train_ds.class_names
    base = tf.keras.applications.MobileNetV3Small(
        input_shape=(224, 224, 3),
        include_top=False,
        weights="imagenet",
    )
    base.trainable = False
    model = tf.keras.Sequential(
        [
            tf.keras.layers.Rescaling(1.0 / 255),
            tf.keras.layers.RandomFlip("horizontal"),
            tf.keras.layers.RandomRotation(0.08),
            base,
            tf.keras.layers.GlobalAveragePooling2D(),
            tf.keras.layers.Dropout(0.25),
            tf.keras.layers.Dense(len(class_names), activation="softmax"),
        ]
    )
    model.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])
    model.fit(train_ds, validation_data=val_ds, epochs=12)
    model.save("app/models/plant_disease_model.keras")
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    Path("app/models").mkdir(parents=True, exist_ok=True)
    Path("app/models/plant_disease_model.tflite").write_bytes(converter.convert())
    Path("app/models/labels.txt").write_text("\n".join(class_names), encoding="utf-8")


if __name__ == "__main__":
    main()
