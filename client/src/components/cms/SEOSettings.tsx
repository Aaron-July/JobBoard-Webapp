import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MediaPicker } from './MediaPicker';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  Share, 
  Globe, 
  Info, 
  Image,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SEOData {
  title?: string;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
  robots?: string;
}

interface SEOSettingsProps {
  data: SEOData;
  onChange: (data: SEOData) => void;
  type?: 'page' | 'post';
  className?: string;
}

export function SEOSettings({ data, onChange, type = 'post', className }: SEOSettingsProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [previewData, setPreviewData] = useState(data);

  useEffect(() => {
    setPreviewData(data);
  }, [data]);

  const handleFieldChange = (field: keyof SEOData, value: string) => {
    const newData = { ...data, [field]: value };
    onChange(newData);
    setPreviewData(newData);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (value: string) => {
    handleFieldChange('title', value);
    // Auto-generate slug if it's empty or matches the old title pattern
    if (!data.slug || data.slug === generateSlug(data.title || '')) {
      handleFieldChange('slug', generateSlug(value));
    }
    // Auto-populate meta title if empty
    if (!data.metaTitle) {
      handleFieldChange('metaTitle', value);
    }
  };

  const getValidationStatus = (field: keyof SEOData, maxLength?: number) => {
    const value = previewData[field] || '';
    if (!value) return { status: 'empty', message: 'Not set' };
    if (maxLength && value.length > maxLength) {
      return { status: 'error', message: `Too long (${value.length}/${maxLength})` };
    }
    if (maxLength && value.length > maxLength * 0.9) {
      return { status: 'warning', message: `Getting long (${value.length}/${maxLength})` };
    }
    return { status: 'success', message: `Good (${value.length}${maxLength ? `/${maxLength}` : ''})` };
  };

  const StatusIcon = ({ status }: { status: string }) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Info className="w-4 h-4 text-gray-400" />;
    }
  };

  const fieldStatus = {
    metaTitle: getValidationStatus('metaTitle', 60),
    metaDescription: getValidationStatus('metaDescription', 160),
    ogTitle: getValidationStatus('ogTitle', 60),
    ogDescription: getValidationStatus('ogDescription', 160),
  };

  return (
    <div className={cn("space-y-6", className)}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            SEO Settings
          </CardTitle>
          <CardDescription>
            Optimize your {type} for search engines and social media sharing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic" className="flex items-center gap-2">
                <Search className="w-4 h-4" />
                Basic SEO
              </TabsTrigger>
              <TabsTrigger value="social" className="flex items-center gap-2">
                <Share className="w-4 h-4" />
                Social Media
              </TabsTrigger>
              <TabsTrigger value="advanced" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Advanced
              </TabsTrigger>
              <TabsTrigger value="preview" className="flex items-center gap-2">
                <Info className="w-4 h-4" />
                Preview
              </TabsTrigger>
            </TabsList>

            {/* Basic SEO Tab */}
            <TabsContent value="basic" className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={data.title || ''}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Enter the title..."
                    data-testid="input-seo-title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Slug</Label>
                  <div className="flex gap-2">
                    <Input
                      id="slug"
                      value={data.slug || ''}
                      onChange={(e) => handleFieldChange('slug', e.target.value)}
                      placeholder="url-friendly-slug"
                      data-testid="input-seo-slug"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleFieldChange('slug', generateSlug(data.title || ''))}
                      data-testid="button-generate-slug"
                    >
                      Generate
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    URL: /blog/{data.slug || 'your-slug'}
                  </p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metaTitle">Meta Title</Label>
                    <div className="flex items-center gap-1">
                      <StatusIcon status={fieldStatus.metaTitle.status} />
                      <Badge variant="outline" className="text-xs">
                        {fieldStatus.metaTitle.message}
                      </Badge>
                    </div>
                  </div>
                  <Input
                    id="metaTitle"
                    value={data.metaTitle || ''}
                    onChange={(e) => handleFieldChange('metaTitle', e.target.value)}
                    placeholder="SEO optimized title for search engines"
                    className={cn(
                      fieldStatus.metaTitle.status === 'error' && 'border-red-500',
                      fieldStatus.metaTitle.status === 'warning' && 'border-yellow-500'
                    )}
                    data-testid="input-meta-title"
                  />
                  <p className="text-sm text-muted-foreground">
                    Appears in search engine results. Recommended: 50-60 characters.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metaDescription">Meta Description</Label>
                    <div className="flex items-center gap-1">
                      <StatusIcon status={fieldStatus.metaDescription.status} />
                      <Badge variant="outline" className="text-xs">
                        {fieldStatus.metaDescription.message}
                      </Badge>
                    </div>
                  </div>
                  <Textarea
                    id="metaDescription"
                    value={data.metaDescription || ''}
                    onChange={(e) => handleFieldChange('metaDescription', e.target.value)}
                    placeholder="Brief description that appears in search results..."
                    className={cn(
                      fieldStatus.metaDescription.status === 'error' && 'border-red-500',
                      fieldStatus.metaDescription.status === 'warning' && 'border-yellow-500'
                    )}
                    rows={3}
                    data-testid="textarea-meta-description"
                  />
                  <p className="text-sm text-muted-foreground">
                    Compelling description for search results. Recommended: 150-160 characters.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="metaKeywords">Meta Keywords</Label>
                  <Input
                    id="metaKeywords"
                    value={data.metaKeywords || ''}
                    onChange={(e) => handleFieldChange('metaKeywords', e.target.value)}
                    placeholder="keyword1, keyword2, keyword3"
                    data-testid="input-meta-keywords"
                  />
                  <p className="text-sm text-muted-foreground">
                    Comma-separated keywords related to your content.
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Social Media Tab */}
            <TabsContent value="social" className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ogTitle">OpenGraph Title</Label>
                    <div className="flex items-center gap-1">
                      <StatusIcon status={fieldStatus.ogTitle.status} />
                      <Badge variant="outline" className="text-xs">
                        {fieldStatus.ogTitle.message}
                      </Badge>
                    </div>
                  </div>
                  <Input
                    id="ogTitle"
                    value={data.ogTitle || ''}
                    onChange={(e) => handleFieldChange('ogTitle', e.target.value)}
                    placeholder="Title for social media sharing"
                    className={cn(
                      fieldStatus.ogTitle.status === 'error' && 'border-red-500',
                      fieldStatus.ogTitle.status === 'warning' && 'border-yellow-500'
                    )}
                    data-testid="input-og-title"
                  />
                  <p className="text-sm text-muted-foreground">
                    Title shown when shared on Facebook, Twitter, LinkedIn, etc.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ogDescription">OpenGraph Description</Label>
                    <div className="flex items-center gap-1">
                      <StatusIcon status={fieldStatus.ogDescription.status} />
                      <Badge variant="outline" className="text-xs">
                        {fieldStatus.ogDescription.message}
                      </Badge>
                    </div>
                  </div>
                  <Textarea
                    id="ogDescription"
                    value={data.ogDescription || ''}
                    onChange={(e) => handleFieldChange('ogDescription', e.target.value)}
                    placeholder="Description for social media sharing..."
                    className={cn(
                      fieldStatus.ogDescription.status === 'error' && 'border-red-500',
                      fieldStatus.ogDescription.status === 'warning' && 'border-yellow-500'
                    )}
                    rows={3}
                    data-testid="textarea-og-description"
                  />
                  <p className="text-sm text-muted-foreground">
                    Description shown in social media previews.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>OpenGraph Image</Label>
                  <MediaPicker
                    onSelect={(fileOrUrl) => {
                      const url = typeof fileOrUrl === 'string' ? fileOrUrl : fileOrUrl.url;
                      handleFieldChange('ogImage', url);
                    }}
                    currentValue={data.ogImage || ''}
                    placeholder="Select Social Media Image"
                    allowUrl={true}
                    fileTypes={['image/*']}
                  />
                  <p className="text-sm text-muted-foreground">
                    Image shown when shared on social media. Recommended: 1200x630 pixels.
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Advanced Tab */}
            <TabsContent value="advanced" className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="canonicalUrl">Canonical URL</Label>
                  <Input
                    id="canonicalUrl"
                    value={data.canonicalUrl || ''}
                    onChange={(e) => handleFieldChange('canonicalUrl', e.target.value)}
                    placeholder="https://example.com/canonical-url"
                    data-testid="input-canonical-url"
                  />
                  <p className="text-sm text-muted-foreground">
                    Canonical URL to prevent duplicate content issues.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="robots">Robots Meta Tag</Label>
                  <Select
                    value={data.robots || 'index,follow'}
                    onValueChange={(value) => handleFieldChange('robots', value)}
                  >
                    <SelectTrigger data-testid="select-robots">
                      <SelectValue placeholder="Select robots directive" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="index,follow">Index, Follow (Default)</SelectItem>
                      <SelectItem value="noindex,follow">No Index, Follow</SelectItem>
                      <SelectItem value="index,nofollow">Index, No Follow</SelectItem>
                      <SelectItem value="noindex,nofollow">No Index, No Follow</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    Controls how search engines crawl and index this content.
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Preview Tab */}
            <TabsContent value="preview" className="space-y-6">
              <div className="space-y-6">
                {/* Search Engine Preview */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Search Engine Preview
                  </h3>
                  <div className="border rounded-lg p-4 bg-white">
                    <div className="space-y-1">
                      <div className="text-blue-600 text-lg hover:underline cursor-pointer">
                        {previewData.metaTitle || previewData.title || 'Your Title Here'}
                      </div>
                      <div className="text-green-700 text-sm">
                        https://yoursite.com/{type === 'post' ? 'blog/' : ''}{previewData.slug || 'your-slug'}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {previewData.metaDescription || 'Your meta description will appear here...'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media Preview */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Share className="w-5 h-5" />
                    Social Media Preview
                  </h3>
                  <div className="border rounded-lg overflow-hidden bg-white max-w-lg">
                    {previewData.ogImage && (
                      <div className="aspect-[1.91/1] bg-gray-100">
                        <img
                          src={previewData.ogImage}
                          alt="Social preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4 space-y-2">
                      <div className="font-semibold text-gray-900">
                        {previewData.ogTitle || previewData.metaTitle || previewData.title || 'Your Title Here'}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {previewData.ogDescription || previewData.metaDescription || 'Your description will appear here...'}
                      </div>
                      <div className="text-gray-500 text-xs">
                        yoursite.com
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

export default SEOSettings;