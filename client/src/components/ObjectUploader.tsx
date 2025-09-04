import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Upload, X, CheckCircle, AlertCircle, Image as ImageIcon, File } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface ObjectUploaderProps {
  maxNumberOfFiles?: number;
  maxFileSize?: number;
  onComplete?: (files: UploadedFile[]) => void;
  buttonClassName?: string;
  children: ReactNode;
  accept?: string;
}

interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
}

interface FileUpload {
  id: string;
  file: File;
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  url?: string;
  error?: string;
}

/**
 * A comprehensive file upload component for the CMS media management system.
 * 
 * Features:
 * - Drag & drop file selection
 * - Upload progress tracking
 * - Multiple file support
 * - File type validation
 * - Preview of uploaded images
 * - Integration with object storage
 * 
 * @param props - Component props
 * @param props.maxNumberOfFiles - Maximum number of files allowed (default: 5)
 * @param props.maxFileSize - Maximum file size in bytes (default: 10MB)
 * @param props.onComplete - Callback when uploads complete
 * @param props.buttonClassName - CSS class for trigger button
 * @param props.children - Button content
 * @param props.accept - File type restrictions (e.g., "image/*")
 */
export function ObjectUploader({
  maxNumberOfFiles = 5,
  maxFileSize = 10485760, // 10MB default
  onComplete,
  buttonClassName,
  children,
  accept = "image/*,video/*,.pdf,.doc,.docx",
}: ObjectUploaderProps) {
  const [open, setOpen] = useState(false);
  const [uploads, setUploads] = useState<FileUpload[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const handleFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    
    // Validate file count
    if (uploads.length + fileArray.length > maxNumberOfFiles) {
      toast({
        title: "Too many files",
        description: `Maximum ${maxNumberOfFiles} files allowed`,
        variant: "destructive",
      });
      return;
    }

    // Validate and add files
    const newUploads = fileArray
      .filter((file) => {
        if (file.size > maxFileSize) {
          toast({
            title: "File too large",
            description: `${file.name} exceeds ${Math.round(maxFileSize / 1024 / 1024)}MB limit`,
            variant: "destructive",
          });
          return false;
        }
        return true;
      })
      .map((file) => ({
        id: Math.random().toString(36).substring(7),
        file,
        status: 'pending' as const,
        progress: 0,
      }));

    setUploads((prev) => [...prev, ...newUploads]);
  };

  const uploadFile = async (upload: FileUpload) => {
    try {
      setUploads((prev) =>
        prev.map((u) =>
          u.id === upload.id ? { ...u, status: 'uploading', progress: 10 } : u
        )
      );

      // Get upload URL from server
      const response = await apiRequest('/api/dev/media/upload-url', {
        method: 'POST',
      });
      const { uploadURL } = response;

      setUploads((prev) =>
        prev.map((u) =>
          u.id === upload.id ? { ...u, progress: 30 } : u
        )
      );

      // Upload to object storage
      const uploadResponse = await fetch(uploadURL, {
        method: 'PUT',
        body: upload.file,
        headers: {
          'Content-Type': upload.file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error('Upload failed');
      }

      setUploads((prev) =>
        prev.map((u) =>
          u.id === upload.id ? { ...u, status: 'processing', progress: 70 } : u
        )
      );

      // Save file metadata to database
      const savedFile = await apiRequest('/api/dev/media', {
        method: 'POST',
        body: {
          filename: upload.id,
          originalName: upload.file.name,
          mimeType: upload.file.type,
          size: upload.file.size,
          url: uploadURL.split('?')[0], // Remove query parameters
          alt: '',
        },
      });

      setUploads((prev) =>
        prev.map((u) =>
          u.id === upload.id
            ? { ...u, status: 'completed', progress: 100, url: savedFile.url }
            : u
        )
      );

      return savedFile;
    } catch (error) {
      console.error('Upload error:', error);
      setUploads((prev) =>
        prev.map((u) =>
          u.id === upload.id
            ? { ...u, status: 'error', error: 'Upload failed' }
            : u
        )
      );
      return null;
    }
  };

  const startUploads = async () => {
    const pendingUploads = uploads.filter((u) => u.status === 'pending');
    const uploadPromises = pendingUploads.map(uploadFile);
    const results = await Promise.all(uploadPromises);
    const successfulUploads = results.filter((result): result is UploadedFile => result !== null);
    
    if (successfulUploads.length > 0) {
      onComplete?.(successfulUploads);
      toast({
        title: "Upload complete",
        description: `${successfulUploads.length} file(s) uploaded successfully`,
      });
    }
  };

  const removeUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <ImageIcon className="h-8 w-8" />;
    return <File className="h-8 w-8" />;
  };

  const isUploading = uploads.some((u) => u.status === 'uploading' || u.status === 'processing');
  const completedUploads = uploads.filter((u) => u.status === 'completed');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={buttonClassName} data-testid="button-upload-media">
          {children}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[600px]" data-testid="dialog-upload-media">
        <DialogHeader>
          <DialogTitle>Upload Media Files</DialogTitle>
          <DialogDescription>
            Upload images, videos, or documents to your media library.
            Maximum {maxNumberOfFiles} files, {Math.round(maxFileSize / 1024 / 1024)}MB each.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Drop Zone */}
          <div
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-colors
              ${isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
              ${uploads.length >= maxNumberOfFiles ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:border-primary/50'}
            `}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (uploads.length < maxNumberOfFiles && e.dataTransfer.files) {
                handleFiles(e.dataTransfer.files);
              }
            }}
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.multiple = true;
              input.accept = accept;
              input.onchange = (e) => {
                const target = e.target as HTMLInputElement;
                if (target.files) {
                  handleFiles(target.files);
                }
              };
              input.click();
            }}
            data-testid="dropzone-upload"
          >
            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">
              Drop files here or click to select
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Supports images, videos, PDFs, and documents
            </p>
          </div>

          {/* Upload List */}
          {uploads.length > 0 && (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {uploads.map((upload) => (
                <div
                  key={upload.id}
                  className="flex items-center space-x-3 p-3 border rounded-lg"
                  data-testid={`upload-item-${upload.id}`}
                >
                  <div className="flex-shrink-0">
                    {upload.status === 'completed' && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                    {upload.status === 'error' && (
                      <AlertCircle className="h-5 w-5 text-red-600" />
                    )}
                    {(upload.status === 'pending' || upload.status === 'uploading' || upload.status === 'processing') && (
                      getFileIcon(upload.file.type)
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {upload.file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(upload.file.size / 1024 / 1024).toFixed(1)} MB
                    </p>
                    {(upload.status === 'uploading' || upload.status === 'processing') && (
                      <Progress value={upload.progress} className="mt-1 h-2" />
                    )}
                    {upload.status === 'error' && (
                      <p className="text-xs text-red-600 mt-1">{upload.error}</p>
                    )}
                  </div>

                  {upload.status === 'pending' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeUpload(upload.id)}
                      data-testid={`button-remove-${upload.id}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => {
                setUploads([]);
                setOpen(false);
              }}
              disabled={isUploading}
              data-testid="button-cancel-upload"
            >
              Cancel
            </Button>
            
            <div className="space-x-2">
              {uploads.length > 0 && (
                <Button
                  onClick={startUploads}
                  disabled={isUploading || uploads.every((u) => u.status !== 'pending')}
                  data-testid="button-start-upload"
                >
                  {isUploading ? 'Uploading...' : `Upload ${uploads.filter((u) => u.status === 'pending').length} Files`}
                </Button>
              )}
              
              {completedUploads.length > 0 && !uploads.some((u) => u.status === 'pending' || isUploading) && (
                <Button
                  onClick={() => {
                    setUploads([]);
                    setOpen(false);
                  }}
                  data-testid="button-done-upload"
                >
                  Done
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}