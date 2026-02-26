const pdfParse = require("pdf-parse");

exports.parsePdf = async (fileBuffer) => {
    try {
        const data = await pdfParse(fileBuffer);
        return data.text;
    } catch (error) {
        throw new Error("Failed to parse PDF");
    }
};
