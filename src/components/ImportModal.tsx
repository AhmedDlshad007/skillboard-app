'use client';

import { useState, useRef } from 'react';
import { X, Upload, AlertCircle } from 'lucide-react';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (file: File, merge: boolean) => Promise<boolean>;
}

const ImportModal = ({ isOpen, onClose, onImport }: ImportModalProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importMode, setImportMode] = useState<'replace' | 'merge'>('replace');
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.name.endsWith('.json')) {
        setError('Please select a valid JSON file');
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
      setError(null);
    }
  };

  const handleImport = async () => {
    if (!selectedFile) return;

    setImporting(true);
    setError(null);

    try {
      const success = await onImport(selectedFile, importMode === 'merge');
      if (success) {
        handleClose();
      } else {
        setError('Failed to import data. Please check the file format.');
      }
    } catch (err) {
      console.error('Import error:', err);
      setError('An error occurred while importing the file.');
    } finally {
      setImporting(false);
    }
  };

  const handleClose = () => {
    setSelectedFile(null);
    setError(null);
    setImportMode('replace');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-card rounded-lg shadow-modal max-w-md w-full p-6 z-10 scale-in">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 text-muted hover:text-foreground transition-fast"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">Import Data</h2>
          <p className="text-sm text-muted">
            Upload a JSON file to restore your skills and progress
          </p>
        </div>

        {/* File Upload */}
        <div className="mb-6">
          <label
            htmlFor="file-upload"
            className="block w-full p-8 border-2 border-dashed border-border rounded-lg hover:border-primary transition-fast cursor-pointer bg-background hover:bg-primary/5"
          >
            <div className="flex flex-col items-center gap-2">
              <Upload className="h-10 w-10 text-muted" />
              <span className="text-sm font-medium text-foreground">
                {selectedFile ? selectedFile.name : 'Choose a JSON file'}
              </span>
              <span className="text-xs text-muted">
                Click to browse or drag and drop
              </span>
            </div>
          </label>
          <input
            ref={fileInputRef}
            id="file-upload"
            type="file"
            accept=".json"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {/* Import Mode Selection */}
        <div className="mb-6 space-y-3">
          <div className="block text-sm font-medium text-foreground mb-2">
            Import Mode
          </div>

          {/* Replace Option */}
          <label htmlFor="mode-replace" className="flex items-start gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-fast">
            <input
              id="mode-replace"
              type="radio"
              name="import-mode"
              value="replace"
              checked={importMode === 'replace'}
              onChange={() => setImportMode('replace')}
              className="mt-1 accent-primary"
            />
            <div className="flex-1">
              <div className="font-medium text-foreground mb-1">Replace All Data</div>
              <p className="text-xs text-muted">
                Delete all existing skills and replace with imported data
              </p>
            </div>
          </label>

          {/* Merge Option */}
          <label htmlFor="mode-merge" className="flex items-start gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-fast">
            <input
              id="mode-merge"
              type="radio"
              name="import-mode"
              value="merge"
              checked={importMode === 'merge'}
              onChange={() => setImportMode('merge')}
              className="mt-1 accent-primary"
            />
            <div className="flex-1">
              <div className="font-medium text-foreground mb-1">Merge with Existing</div>
              <p className="text-xs text-muted">
                Keep existing skills and add imported ones
              </p>
            </div>
          </label>
        </div>

        {/* Warning for Replace Mode */}
        {importMode === 'replace' && (
          <div className="mb-6 flex items-start gap-3 p-3 bg-warning/10 border border-warning/30 rounded-lg">
            <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-warning">Warning</p>
              <p className="text-xs text-warning/80 mt-1">
                This will permanently delete all your current data. Consider exporting first.
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-3 bg-error/10 border border-error/30 rounded-lg">
            <p className="text-sm text-error">{error}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleClose}
            disabled={importing}
            className="flex-1 px-4 py-2.5 bg-background text-foreground border border-border rounded-lg hover:bg-gray-100 transition-fast font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={!selectedFile || importing}
            className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-accent transition-fast font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 btn-primary"
          >
            {importing ? (
              <>
                <div className="spinner h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                <span>Importing...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                <span>Import</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportModal;
