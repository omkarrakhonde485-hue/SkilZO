const crypto = require('crypto');

/**
 * Generates a SHA-256 hash for the given text content.
 * @param {string} content - The text to hash
 * @returns {string} The resulting hash
 */
exports.generateHash = (content) => {
    return crypto.createHash('sha256').update(content).digest('hex');
};
