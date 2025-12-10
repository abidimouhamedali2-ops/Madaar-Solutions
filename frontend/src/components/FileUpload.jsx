/**
 * File Upload Component with drag-and-drop support
 */

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { formatFileSize, getFileIcon } from '../utils/helpers';

const FileUpload = ({
    file,
    onFileSelect,
    onFileRemove,
    accept = {
        'image/*': ['.jpg', '.jpeg', '.png', '.gif'],
        'application/pdf': ['.pdf'],
        'application/msword': ['.doc'],
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
        'text/plain': ['.txt'],
        'application/vnd.ms-excel': ['.xls'],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    maxSize = 10 * 1024 * 1024, // 10MB
}) => {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles.length > 0) {
            onFileSelect(acceptedFiles[0]);
        }
    }, [onFileSelect]);

    const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
        onDrop,
        accept,
        maxSize,
        multiple: false,
    });

    const hasError = fileRejections.length > 0;
    const errorMessage = hasError
        ? fileRejections[0]?.errors[0]?.message || 'File not accepted'
        : null;

    return (
        <div className="file-upload-wrapper">
            {!file ? (
                <div
                    {...getRootProps()}
                    className={`file-upload ${isDragActive ? 'active' : ''} ${hasError || isDragReject ? 'error' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label="Upload file by clicking or dragging"
                >
                    <input {...getInputProps()} />
                    <div className="file-upload-icon">
                        <i className="fas fa-cloud-upload-alt" aria-hidden="true" />
                    </div>
                    <div className="file-upload-text">
                        {isDragActive ? (
                            'Drop the file here...'
                        ) : (
                            <>
                                <strong>Click to upload</strong> or drag and drop
                            </>
                        )}
                    </div>
                    <div className="file-upload-hint">
                        PDF, DOC, DOCX, JPG, PNG, or TXT (max 10MB)
                    </div>
                    {errorMessage && (
                        <div className="form-error" style={{ marginTop: 'var(--spacing-3)' }}>
                            <i className="fas fa-exclamation-circle" aria-hidden="true" />
                            {errorMessage}
                        </div>
                    )}
                </div>
            ) : (
                <div className="file-preview">
                    <div className="file-preview-icon">
                        <i className={`fas ${getFileIcon(file.name)}`} aria-hidden="true" />
                    </div>
                    <div className="file-preview-info">
                        <div className="file-preview-name">{file.name}</div>
                        <div className="file-preview-size">{formatFileSize(file.size)}</div>
                    </div>
                    <button
                        type="button"
                        className="file-preview-remove"
                        onClick={onFileRemove}
                        aria-label="Remove file"
                    >
                        <i className="fas fa-times" aria-hidden="true" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
