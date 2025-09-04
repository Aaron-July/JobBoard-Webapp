import { useState, useEffect, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import RichTextEditor from './RichTextEditor';
import { MediaPicker } from './MediaPicker';
import { 
  Search, 
  Edit3, 
  Type, 
  FileText, 
  Image as ImageIcon, 
  Layout,
  Filter,
  Save,
  X
} from 'lucide-react';

interface ContentElement {
  id: string;
  key: string;
  type: 'text' | 'richtext' | 'image' | 'section';
  value: string;
  page: string;
  section?: string;
  order: number;
  metadata?: Record<string, any>;
}

const contentElementSchema = z.object({
  id: z.string().optional(),
  key: z.string().min(1, 'Content key is required'),
  type: z.enum(['text', 'richtext', 'image', 'section']),
  value: z.string(),
  page: z.string().min(1, 'Page is required'),
  section: z.string().optional(),
  order: z.number().default(0),
  metadata: z.record(z.any()).optional(),
});

const CONTENT_TYPES = [
  { value: 'text', label: 'Simple Text', icon: Type },
  { value: 'richtext', label: 'Rich Text', icon: FileText },
  { value: 'image', label: 'Image', icon: ImageIcon },
  { value: 'section', label: 'Content Section', icon: Layout },
];

const PAGE_OPTIONS = [
  { value: 'home', label: 'Homepage' },
  { value: 'jobs', label: 'Jobs Page' },
  { value: 'about', label: 'About Us' },
  { value: 'contact', label: 'Contact' },
  { value: 'pricing', label: 'Pricing' },
  { value: 'employers', label: 'For Employers' },
  { value: 'candidates', label: 'For Candidates' },
  { value: 'blog', label: 'Blog' },
];

export function GlobalSearch() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterPage, setFilterPage] = useState<string>('all');
  const [editingElement, setEditingElement] = useState<ContentElement | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const form = useForm<ContentElement>({
    resolver: zodResolver(contentElementSchema),
    defaultValues: {
      key: '',
      type: 'text',
      value: '',
      page: '',
      section: '',
      order: 0,
      metadata: {},
    },
  });

  // Fetch all content across all pages
  const { data: allContent, isLoading } = useQuery({
    queryKey: ['/api/dev/cms-content/all'],
    queryFn: async () => {
      const response = await fetch('/api/dev/cms-content/all', {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch content');
      return response.json();
    },
  });

  // Filter and search content
  const filteredContent = useMemo(() => {
    if (!allContent) return [];

    let filtered = allContent as ContentElement[];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((element) => {
        const searchableText = [
          element.key,
          element.value,
          element.page,
          element.section || '',
          element.type,
        ].join(' ').toLowerCase();
        
        return searchableText.includes(query);
      });
    }

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter((element) => element.type === filterType);
    }

    // Apply page filter
    if (filterPage !== 'all') {
      filtered = filtered.filter((element) => element.page === filterPage);
    }

    return filtered.sort((a, b) => {
      // Sort by page first, then by order
      if (a.page !== b.page) {
        return a.page.localeCompare(b.page);
      }
      return a.order - b.order;
    });
  }, [allContent, searchQuery, filterType, filterPage]);

  // Update content element mutation
  const updateElementMutation = useMutation({
    mutationFn: async (data: ContentElement) => {
      const response = await fetch(`/api/dev/cms-content/${data.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to update content');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: 'Success', description: 'Content updated successfully' });
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms-content'] });
      setIsEditDialogOpen(false);
      setEditingElement(null);
      form.reset();
    },
    onError: () => {
      toast({ 
        title: 'Error', 
        description: 'Failed to update content', 
        variant: 'destructive' 
      });
    },
  });

  const handleEdit = (element: ContentElement) => {
    setEditingElement(element);
    form.reset(element);
    setIsEditDialogOpen(true);
  };

  const handleSubmit = (data: ContentElement) => {
    updateElementMutation.mutate(data);
  };

  const handleCloseEdit = () => {
    setIsEditDialogOpen(false);
    setEditingElement(null);
    form.reset();
  };

  const getContentPreview = (element: ContentElement) => {
    switch (element.type) {
      case 'text':
        return element.value.substring(0, 150) + (element.value.length > 150 ? '...' : '');
      case 'richtext':
        const stripped = element.value.replace(/<[^>]*>/g, '');
        return stripped.substring(0, 150) + (stripped.length > 150 ? '...' : '');
      case 'image':
        return element.value ? 'Image URL: ' + element.value : 'No image URL';
      case 'section':
        return `Section: ${element.section || 'Default'}`;
      default:
        return element.value;
    }
  };

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? 
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">{part}</mark> : 
        part
    );
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Global Content Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search content, keys, pages, sections..."
              className="pl-10"
              data-testid="input-global-search"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {CONTENT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterPage} onValueChange={setFilterPage}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Pages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pages</SelectItem>
                {PAGE_OPTIONS.map((page) => (
                  <SelectItem key={page.value} value={page.value}>
                    {page.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(searchQuery || filterType !== 'all' || filterPage !== 'all') && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setFilterType('all');
                  setFilterPage('all');
                }}
                data-testid="button-clear-filters"
              >
                Clear Filters
              </Button>
            )}
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            {isLoading ? 'Loading...' : `Found ${filteredContent.length} content elements`}
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      <div className="space-y-4">
        {isLoading ? (
          <Card>
            <CardContent className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </CardContent>
          </Card>
        ) : filteredContent.length > 0 ? (
          filteredContent.map((element) => {
            const TypeIcon = CONTENT_TYPES.find(t => t.value === element.type)?.icon || Type;
            const pageLabel = PAGE_OPTIONS.find(p => p.value === element.page)?.label || element.page;
            
            return (
              <Card key={element.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <TypeIcon className="w-5 h-5 text-muted-foreground" />
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{element.type}</Badge>
                        <Badge variant="secondary">{pageLabel}</Badge>
                        {element.section && (
                          <Badge variant="outline">{element.section}</Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEdit(element)}
                      data-testid={`button-edit-search-${element.key}`}
                    >
                      <Edit3 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="font-medium">
                      {highlightText(element.key, searchQuery)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {highlightText(getContentPreview(element), searchQuery)}
                    </div>
                  </div>

                  {element.type === 'image' && element.value && (
                    <div className="mt-3">
                      <img
                        src={element.value}
                        alt={element.key}
                        className="w-24 h-16 object-cover rounded border"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Card>
            <CardContent className="text-center py-8">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">
                {searchQuery || filterType !== 'all' || filterPage !== 'all' 
                  ? 'No content found matching your search criteria.' 
                  : 'No content elements found.'
                }
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit3 className="w-5 h-5" />
              Edit Content Element
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-4 top-4"
              onClick={handleCloseEdit}
            >
              <X className="w-4 h-4" />
            </Button>
          </DialogHeader>

          {editingElement && (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="key"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Content Key *</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-edit-key" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Content Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-edit-type">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {CONTENT_TYPES.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="section"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Section</FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="input-edit-section" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="value"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content Value *</FormLabel>
                      <FormControl>
                        {form.watch('type') === 'richtext' ? (
                          <RichTextEditor
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Enter rich text content..."
                            minHeight={200}
                          />
                        ) : form.watch('type') === 'image' ? (
                          <MediaPicker
                            onSelect={(fileOrUrl) => {
                              const url = typeof fileOrUrl === 'string' ? fileOrUrl : fileOrUrl.url;
                              field.onChange(url);
                            }}
                            currentValue={field.value}
                            placeholder="Select Image"
                            allowUrl={true}
                            fileTypes={['image/*']}
                          />
                        ) : (
                          <Input {...field} data-testid="input-edit-value" />
                        )}
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    disabled={updateElementMutation.isPending}
                    data-testid="button-save-edit"
                  >
                    {updateElementMutation.isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCloseEdit}
                    data-testid="button-cancel-edit"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default GlobalSearch;