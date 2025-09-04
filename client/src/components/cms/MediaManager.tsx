import { useState, useRef } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, 
  Search, 
  Filter, 
  Image, 
  File, 
  Video, 
  Music, 
  FileText,
  Trash2, 
  Download, 
  Eye,
  Copy,
  Grid3X3,
  List,
  Calendar,
  User,
  HardDrive,
  RefreshCw
} from 'lucide-react';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { cn } from '@/lib/utils';
import type { MediaFile } from '@shared/schema';

interface MediaManagerProps {
  onSelectFile?: (file: MediaFile) => void;
  allowMultiple?: boolean;
  fileTypes?: string[];
  maxFileSize?: number;
}

export function MediaManager({ 
  onSelectFile, 
  allowMultiple = false, 
  fileTypes = [], 
  maxFileSize = 10485760 // 10MB
}: MediaManagerProps) {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Fetch media files
  const { data: mediaFiles, isLoading, refetch } = useQuery({
    queryKey: ['/api/dev/media'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/dev/media');
      return response.json();
    },
  });

  // Upload mutation
  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await apiRequest('POST', '/api/dev/media/upload', formData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dev/media'] });
      toast({
        title: "Upload Successful",
        description: "Your files have been uploaded successfully.",
      });
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    },
    onError: (error) => {
      setIsUploading(false);
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload files.",
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (fileId: string) => {
      await apiRequest('DELETE', `/api/dev/media/${fileId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dev/media'] });
      setSelectedFiles(prev => prev.filter(id => !selectedFiles.includes(id)));
      toast({
        title: "File Deleted",
        description: "The file has been deleted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Delete Failed",
        description: error instanceof Error ? error.message : "Failed to delete file.",
        variant: "destructive",
      });
    },
  });

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files?.length) return;

    setIsUploading(true);
    const formData = new FormData();
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Validate file type
      if (fileTypes.length > 0 && !fileTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: `File type ${file.type} is not allowed.`,
          variant: "destructive",
        });
        setIsUploading(false);
        return;
      }
      
      // Validate file size
      if (file.size > maxFileSize) {
        toast({
          title: "File Too Large",
          description: `File ${file.name} exceeds the maximum size limit.`,
          variant: "destructive",
        });
        setIsUploading(false);
        return;
      }
      
      formData.append('files', file);
    }

    uploadMutation.mutate(formData);
  };

  const handleFileSelect = (file: MediaFile) => {
    if (!allowMultiple) {
      onSelectFile?.(file);
      return;
    }
    
    setSelectedFiles(prev => 
      prev.includes(file.id) 
        ? prev.filter(id => id !== file.id)
        : [...prev, file.id]
    );
  };

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: `${label} copied to clipboard.`,
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <Image className="h-4 w-4" />;
    if (mimeType.startsWith('video/')) return <Video className="h-4 w-4" />;
    if (mimeType.startsWith('audio/')) return <Music className="h-4 w-4" />;
    if (mimeType.includes('pdf') || mimeType.includes('document')) return <FileText className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredFiles = (mediaFiles || [])
    .filter((file: MediaFile) => {
      if (filterType !== 'all' && !file.mimeType.startsWith(filterType)) return false;
      if (searchQuery && !file.filename.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a: MediaFile, b: MediaFile) => {
      switch (sortBy) {
        case 'name': return a.filename.localeCompare(b.filename);
        case 'size': return (b.size || 0) - (a.size || 0);
        case 'date': return new Date(b.uploadedAt || 0).getTime() - new Date(a.uploadedAt || 0).getTime();
        default: return 0;
      }
    });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading media files...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Media Manager</h2>
          <p className="text-muted-foreground">
            Upload and manage your media files
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isLoading}
          >
            <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
            Refresh
          </Button>
          
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            data-testid="button-upload-media"
          >
            <Upload className="h-4 w-4 mr-2" />
            {isUploading ? 'Uploading...' : 'Upload Files'}
          </Button>
        </div>
      </div>

      {/* File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileUpload}
        style={{ display: 'none' }}
        accept={fileTypes.join(',')}
        data-testid="input-file-upload"
      />

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-media"
            />
          </div>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-32" data-testid="select-filter-type">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Files</SelectItem>
              <SelectItem value="image">Images</SelectItem>
              <SelectItem value="video">Videos</SelectItem>
              <SelectItem value="audio">Audio</SelectItem>
              <SelectItem value="application">Documents</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
            <SelectTrigger className="w-32" data-testid="select-sort-by">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="size">Size</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
            data-testid="button-grid-view"
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
            data-testid="button-list-view"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <File className="h-4 w-4" />
          {filteredFiles.length} files
        </div>
        <div className="flex items-center gap-1">
          <HardDrive className="h-4 w-4" />
          {formatFileSize(filteredFiles.reduce((total: number, file: MediaFile) => total + (file.size || 0), 0))} total
        </div>
      </div>

      {/* Files Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredFiles.map((file: MediaFile) => (
            <MediaCard
              key={file.id}
              file={file}
              isSelected={selectedFiles.includes(file.id)}
              onSelect={() => handleFileSelect(file)}
              onDelete={() => deleteMutation.mutate(file.id)}
              onCopy={copyToClipboard}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredFiles.map((file: MediaFile) => (
            <MediaRow
              key={file.id}
              file={file}
              isSelected={selectedFiles.includes(file.id)}
              onSelect={() => handleFileSelect(file)}
              onDelete={() => deleteMutation.mutate(file.id)}
              onCopy={copyToClipboard}
            />
          ))}
        </div>
      )}

      {filteredFiles.length === 0 && (
        <div className="text-center py-12">
          <File className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No files found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || filterType !== 'all' 
              ? "Try adjusting your search or filter criteria" 
              : "Upload some files to get started"
            }
          </p>
          {!searchQuery && filterType === 'all' && (
            <Button onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-4 w-4 mr-2" />
              Upload First File
            </Button>
          )}
        </div>
      )}

      {/* Selected Files Actions */}
      {allowMultiple && selectedFiles.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-background border rounded-lg p-4 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              {selectedFiles.length} files selected
            </span>
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button size="sm" variant="outline">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

interface MediaCardProps {
  file: MediaFile;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onCopy: (text: string, label: string) => void;
}

function MediaCard({ file, isSelected, onSelect, onDelete, onCopy }: MediaCardProps) {
  const isImage = file.mimeType.startsWith('image/');
  
  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all hover:shadow-md",
        isSelected && "ring-2 ring-primary"
      )}
      onClick={onSelect}
      data-testid={`media-card-${file.id}`}
    >
      <CardContent className="p-3">
        <div className="aspect-square mb-2 bg-muted rounded-md flex items-center justify-center overflow-hidden">
          {isImage ? (
            <img 
              src={file.url} 
              alt={file.filename}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-muted-foreground">
              {file.mimeType.startsWith('image/') && <Image className="h-8 w-8" />}
              {file.mimeType.startsWith('video/') && <Video className="h-8 w-8" />}
              {file.mimeType.startsWith('audio/') && <Music className="h-8 w-8" />}
              {!file.mimeType.match(/^(image|video|audio)\//) && <File className="h-8 w-8" />}
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium truncate" title={file.filename}>
            {file.filename}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{file.size ? formatFileSize(file.size) : 'Unknown'}</span>
            <Badge variant="secondary" className="text-xs">
              {file.mimeType.split('/')[0]}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface MediaRowProps {
  file: MediaFile;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onCopy: (text: string, label: string) => void;
}

function MediaRow({ file, isSelected, onSelect, onDelete, onCopy }: MediaRowProps) {
  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all hover:shadow-sm",
        isSelected && "ring-2 ring-primary"
      )}
      onClick={onSelect}
      data-testid={`media-row-${file.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex items-center justify-center w-10 h-10 bg-muted rounded">
              {file.mimeType.startsWith('image/') ? (
                <img 
                  src={file.url} 
                  alt={file.filename}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="text-muted-foreground">
                  {file.mimeType.startsWith('image/') && <Image className="h-4 w-4" />}
                  {file.mimeType.startsWith('video/') && <Video className="h-4 w-4" />}
                  {file.mimeType.startsWith('audio/') && <Music className="h-4 w-4" />}
                  {!file.mimeType.match(/^(image|video|audio)\//) && <File className="h-4 w-4" />}
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <p className="font-medium">{file.filename}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{file.size ? formatFileSize(file.size) : 'Unknown'}</span>
                <span>{file.mimeType}</span>
                {file.uploadedAt && (
                  <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onCopy(file.url, 'URL')}
              data-testid={`button-copy-url-${file.id}`}
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => window.open(file.url, '_blank')}
              data-testid={`button-view-${file.id}`}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={onDelete}
              data-testid={`button-delete-${file.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};