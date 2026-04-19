import React, { useState } from 'react';
import { Button, Typography, Box } from '@mui/material';
import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function FileUploadWithPreview() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [numPages, setNumPages] = useState(null);

  const handleFileChange = (event) => {
    const uploadedFile = event.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      const fileUrl = URL.createObjectURL(uploadedFile);
      setPreviewUrl(fileUrl);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const renderPreview = () => {
    if (!file) return null;

    const fileType = file.type;

    if (fileType.startsWith('image/')) {
      // Render image preview
      return (
        <Box mt={2}>
          <Typography variant="subtitle1">Image Preview:</Typography>
          <img
            src={previewUrl}
            alt="Preview"
            style={{ maxWidth: '100%', maxHeight: 400, borderRadius: 8 }}
          />
        </Box>
      );
    }

    if (fileType === 'application/pdf') {
      // Render PDF preview (only first page for performance)
      return (
        <Box mt={2}>
          <Typography variant="subtitle1">PDF Preview:</Typography>
          <Document
            file={previewUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(err) => console.error('PDF load error:', err)}
          >
            <Page pageNumber={1} width={600} />
          </Document>
        </Box>
      );
    }

    return (
      <Typography color="error">Unsupported file type: {fileType}</Typography>
    );
  };

  return (
    <Box p={3}>
      <input
        accept="application/pdf,image/*"
        style={{ display: 'none' }}
        id="upload-button"
        type="file"
        onChange={handleFileChange}
      />
      <label htmlFor="upload-button">
        <Button variant="contained" component="span" color="primary">
          Upload File
        </Button>
      </label>

      {file && (
        <Typography mt={2} variant="body1">
          Selected File: {file.name}
        </Typography>
      )}

      {renderPreview()}
    </Box>
  );
}

export default FileUploadWithPreview;
