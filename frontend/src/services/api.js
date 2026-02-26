export const uploadPdf = async (file) => {
    const formData = new FormData();
    formData.append('pdf', file);

    const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
    });
    return res.json();
};

export const getAssessment = async (hash, text) => {
    const res = await fetch('http://localhost:5000/api/assess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hash, text }),
    });
    return res.json();
};
