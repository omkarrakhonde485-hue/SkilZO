const express = require("express");
const multer = require("multer");
const { uploadPdf, getAssessment } = require("../controllers/contentController");

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post("/upload", upload.single("pdf"), uploadPdf);
router.post("/assess", getAssessment);

module.exports = router;
