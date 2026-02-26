const pdfParser = require("../utils/pdfParser");
const hashGenerator = require("../utils/hashGenerator");
const geminiService = require("../services/geminiService");

// In-Memory Database for Caching
// In production, this would be Redis or MongoDB
const analysisCache = new Map();

exports.uploadPdf = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No PDF file uploaded" });
        }

        // 1. Extract and Clean Text
        const parsedText = await pdfParser.parsePdf(req.file.buffer);

        // 2. Generate Hash
        const fileHash = hashGenerator.generateHash(parsedText);

        res.json({ success: true, text: parsedText, hash: fileHash });
    } catch (error) {
        console.error("Error in uploadPdf:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

exports.getAssessment = async (req, res) => {
    try {
        const { hash, text } = req.body;

        if (!hash || !text) {
            return res.status(400).json({ error: "Hash and text are required" });
        }

        // 3. Cache Checking Strategy
        if (analysisCache.has(hash)) {
            console.log(`Cache Hit for Hash: ${hash}`);
            return res.json({ success: true, data: analysisCache.get(hash), source: 'cache' });
        }

        console.log(`Cache Miss for Hash: ${hash}. Calling Gemini AI...`);

        // 4. API Request & Storing
        const analysis = await geminiService.generateDiagnosticAssessment(text);

        analysisCache.set(hash, analysis);

        res.json({ success: true, data: analysis, source: 'ai' });
    } catch (error) {
        console.error("Error in getAssessment:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
