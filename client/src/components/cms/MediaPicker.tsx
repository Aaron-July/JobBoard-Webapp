import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Image, Link, Upload } from 'lucide-react';
import { MediaManager } from './MediaManager';
import type { MediaFile } from '@shared/schema';

interface MediaPickerProps {
  onSelect: (file: MediaFile | string) => void;
  currentValue?: string;
  placeholder?: string;
  allowUrl?: boolean;
  fileTypes?: string[];
  trigger?: React.ReactNode;
}

export function MediaPicker({
  onSelect,
  currentValue,
  placeholder = "Select media file",
  allowUrl = true,
  fileTypes = ['image/*'],
  trigger
}: MediaPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'library' | 'url'>('library');
  const [urlValue, setUrlValue] = useState('');

  const handleFileSelect = (file: MediaFile) => {
    onSelect(file);
    setIsOpen(false);
  };

  const handleUrlSubmit = () => {
    if (urlValue.trim()) {
      onSelect(urlValue.trim());
      setIsOpen(false);
      setUrlValue('');
    }
  };

  const isImageUrl = (url: string) => {
    return url.match(/\.(jpeg|jpg|gif|png|webp)$/i) !== null;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <div className="space-y-2">
            {currentValue && (
              <div className="relative group">
                {isImageUrl(currentValue) ? (
                  <img 
                    src={currentValue}
                    alt="Selected media"
                    className="w-full h-40 object-cover rounded-lg border"
                  />
                ) : (
                  <div className="w-full h-40 bg-muted rounded-lg border flex items-center justify-center">
                    <div className="text-center">
                      <Link className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground truncate max-w-[200px]">
                        {currentValue}
                      </p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Badge variant="secondary">Click to change</Badge>
                </div>
              </div>
            )}
            <Button
              variant="outline"
              className="w-full"
              data-testid="button-select-media"
            >
              <Upload className="h-4 w-4 mr-2" />
              {currentValue ? 'Change Media' : placeholder}
            </Button>
          </div>
        )}
      </DialogTrigger>
      
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Select Media</DialogTitle>
          <DialogDescription>
            Choose a file from your media library or enter a URL
          </DialogDescription>
        </DialogHeader>

        <div className="flex h-full">
          {/* Sidebar */}
          <div className="w-48 border-r pr-4">
            <div className="space-y-2">
              <Button
                variant={activeTab === 'library' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => setActiveTab('library')}
                data-testid="tab-media-library"
              >
                <Image className="h-4 w-4 mr-2" />
                Media Library
              </Button>
              {allowUrl && (
                <Button
                  variant={activeTab === 'url' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab('url')}
                  data-testid="tab-url-input"
                >
                  <Link className="h-4 w-4 mr-2" />
                  URL
                </Button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 pl-4 overflow-hidden">
            {activeTab === 'library' ? (
              <div className="h-full overflow-auto">
                <MediaManager
                  onSelectFile={handleFileSelect}
                  fileTypes={fileTypes}
                />
              </div>
            ) : (
              <div className="space-y-4 p-4">
                <h3 className="text-lg font-semibold">Enter Media URL</h3>
                <div className="space-y-4">
                  <Input
                    placeholder="https://example.com/image.jpg"
                    value={urlValue}
                    onChange={(e) => setUrlValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleUrlSubmit()}
                    data-testid="input-media-url"
                  />
                  
                  {urlValue && isImageUrl(urlValue) && (
                    <div className="border rounded-lg overflow-hidden">
                      <img
                        src={urlValue}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={handleUrlSubmit}
                      disabled={!urlValue.trim()}
                      data-testid="button-use-url"
                    >
                      Use URL
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setUrlValue('')}
                      data-testid="button-clear-url"
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}