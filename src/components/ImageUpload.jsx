import React, { useRef, useState } from "react";

function ImageUpload() {
  const fileRef = useRef(null);
  const [image, setImage] = useState(null);

  const handleUploadClick = () => {
    fileRef.current.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const removeImage = () => {
    setImage(null);
    fileRef.current.value = "";
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>📸 Image Upload Preview</h2>

        <div style={styles.imageBox}>
          {image ? (
            <img src={image} alt="preview" style={styles.image} />
          ) : (
            <p style={styles.placeholder}>
              No image selected. Upload to preview
            </p>
          )}
        </div>

        <input
          type="file"
          ref={fileRef}
          onChange={handleChange}
          accept="image/*"
          style={{ display: "none" }}
        />

        <div style={styles.buttons}>
          <button style={styles.uploadBtn} onClick={handleUploadClick}>
            Upload Image
          </button>

          {image && (
            <button style={styles.removeBtn} onClick={removeImage}>
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "350px",
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  title: {
    marginBottom: "15px",
    color: "#333",
  },

  imageBox: {
    width: "100%",
    height: "250px",
    border: "2px dashed #bbb",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    background: "#f9f9f9",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  placeholder: {
    color: "#888",
    fontSize: "14px",
  },

  buttons: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
  },

  uploadBtn: {
    padding: "10px 15px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    flex: 1,
    marginRight: "10px",
  },

  removeBtn: {
    padding: "10px 15px",
    border: "none",
    background: "#ef4444",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    flex: 1,
  },
};

export default ImageUpload;