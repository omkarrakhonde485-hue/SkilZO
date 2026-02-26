const pdfParse = require("pdf-parse");

const cleanText = (text) => {
    if (!text) return "";

    return text
        // Remove extra whitespace and newlines but preserve paragraph structure
        .replace(/[\r\n]+/g, '\n')
        // Remove common page number patterns (e.g., "Page 1", "- 2 -", just loose numbers at ends of lines)
        .replace(/^\s*\d+\s*$/gm, '')
        .replace(/Page\s*\d+/gi, '')
        // Replace multiple spaces with a single space
        .replace(/[ ]{2,}/g, ' ')
        // Trim leading and trailing spaces from each line
        .split('\n').map(line => line.trim()).filter(line => line.length > 0).join('\n')
        // Limit to first 15000 chars to avoid token limits for free API tiers
        .substring(0, 15000);
};

exports.parsePdf = async (fileBuffer) => {
    try {
        const data = await pdfParse(fileBuffer);
        const cleanedText = cleanText(data.text);
        return cleanedText;
    } catch (error) {
        console.error("PDF Parse Error Detail:", error);
        throw new Error("Failed to parse and clean PDF");
    }
};
