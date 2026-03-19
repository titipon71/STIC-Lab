const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Multer setup for file uploads (store in memory)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST /submit — receive form data and return it back
app.post("/submit", upload.single("transferProof"), (req, res) => {
  const { fullName, keycardOption, address, bankOption } = req.body;
  const file = req.file;

  const responseData = {
    name: fullName || "",
    keycard: keycardOption || "",
    address: address || "",
    bank: bankOption || "",
    fileName: file ? file.originalname : "",
  };

  res.json(responseData);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});