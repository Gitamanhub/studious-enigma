const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// 📂 Ensure uploads folder exists
const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

// 📂 Serve static front-end files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 📌 Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safeName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, safeName);
  },
});

const upload = multer({ storage });

// 📌 File fields config
const fileFields = [
  { name: "matric" },
  { name: "matricMarks" },
  { name: "inter" },
  { name: "interMarks" },
  { name: "cnic" },
  { name: "photo" },
  { name: "otherDocs" }
];

// 📌 Submit Route
app.post("/submit", upload.fields(fileFields), (req, res) => {
  try {
    const body = req.body;
    const files = req.files || {};

    console.log("✅ New Submission Received");
    console.log("Fields:", body);
    console.log(
      "Files:",
      Object.keys(files).reduce((acc, k) => {
        acc[k] = files[k].map((f) => ({
          originalname: f.originalname,
          filename: f.filename,
          path: f.path,
        }));
        return acc;
      }, {})
    );

    return res.status(200).json({
      success: true,
      message: "Form submitted successfully!",
    });
  } catch (err) {
    console.error("❌ Submit error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Server error, please try again.",
    });
  }
});

// 📌 Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running at: http://localhost:${PORT}`);
});
