import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import RichTextEditor from './RichTextEditor';
import SEOSettings from './SEOSettings';
import { MediaPicker } from './MediaPicker';
import { 
  Globe, 
  Save, 
  Eye, 
  Plus, 
  Trash2, 
  Edit3,
  Type,
  Image as ImageIcon,
  Settings,
  FileText,
  Layout
} from 'lucide-react';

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

type ContentElement = z.infer<typeof contentElementSchema>;

interface GlobalContentEditorProps {
  page?: string;
  onContentChange?: (content: ContentElement[]) => void;
}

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

const CONTENT_TYPES = [
  { value: 'text', label: 'Simple Text', icon: Type },
  { value: 'richtext', label: 'Rich Text', icon: FileText },
  { value: 'image', label: 'Image', icon: ImageIcon },
  { value: 'section', label: 'Content Section', icon: Layout },
];

export function GlobalContentEditor({ page: initialPage, onContentChange }: GlobalContentEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedPage, setSelectedPage] = useState(initialPage || 'home');
  const [editingElement, setEditingElement] = useState<ContentElement | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const form = useForm<ContentElement>({
    resolver: zodResolver(contentElementSchema),
    defaultValues: {
      key: '',
      type: 'text',
      value: '',
      page: selectedPage,
      section: '',
      order: 0,
      metadata: {},
    },
  });

  // Fetch content for selected page
  const { data: pageContent, isLoading } = useQuery({
    queryKey: ['/api/dev/cms-content', selectedPage],
    queryFn: async () => {
      const response = await fetch(`/api/dev/cms-content?page=${selectedPage}`, {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch content');
      return response.json();
    },
  });

  // Save content element mutation
  const saveElementMutation = useMutation({
    mutationFn: async (data: ContentElement) => {
      const url = data.id ? `/api/dev/cms-content/${data.id}` : '/api/dev/cms-content';
      const method = data.id ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to save content');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: 'Success', description: 'Content saved successfully' });
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms-content'] });
      setEditingElement(null);
      setIsCreating(false);
      form.reset();
    },
    onError: () => {
      toast({ 
        title: 'Error', 
        description: 'Failed to save content', 
        variant: 'destructive' 
      });
    },
  });

  // Delete content element mutation
  const deleteElementMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/dev/cms-content/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to delete content');
    },
    onSuccess: () => {
      toast({ title: 'Success', description: 'Content deleted successfully' });
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms-content'] });
    },
  });

  const handleEdit = (element: ContentElement) => {
    setEditingElement(element);
    setIsCreating(false);
    form.reset(element);
  };

  const handleCreate = () => {
    setIsCreating(true);
    setEditingElement(null);
    form.reset({
      key: '',
      type: 'text',
      value: '',
      page: selectedPage,
      section: '',
      order: (pageContent?.length || 0),
      metadata: {},
    });
  };

  const handleSubmit = (data: ContentElement) => {
    saveElementMutation.mutate(data);
  };

  const handleCancel = () => {
    setEditingElement(null);
    setIsCreating(false);
    form.reset();
  };

  const getContentPreview = (element: ContentElement) => {
    switch (element.type) {
      case 'text':
        return element.value.substring(0, 100) + (element.value.length > 100 ? '...' : '');
      case 'richtext':
        const stripped = element.value.replace(/<[^>]*>/g, '');
        return stripped.substring(0, 100) + (stripped.length > 100 ? '...' : '');
      case 'image':
        return element.value ? 'Image URL set' : 'No image';
      case 'section':
        return `Section: ${element.section || 'Default'}`;
      default:
        return element.value;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Global Content Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Label htmlFor="page-select">Select Page:</Label>
            <Select value={selectedPage} onValueChange={setSelectedPage}>
              <SelectTrigger className="w-64" id="page-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={handleCreate}
              className="ml-auto"
              data-testid="button-add-content"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Content
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content List */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Page Content Elements</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                </div>
              ) : pageContent && pageContent.length > 0 ? (
                <div className="space-y-3">
                  {pageContent.map((element: ContentElement) => {
                    const TypeIcon = CONTENT_TYPES.find(t => t.value === element.type)?.icon || Type;
                    return (
                      <div
                        key={element.id}
                        className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <TypeIcon className="w-4 h-4 text-muted-foreground" />
                            <Badge variant="outline">{element.type}</Badge>
                            <span className="font-medium">{element.key}</span>
                          </div>
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEdit(element)}
                              data-testid={`button-edit-${element.key}`}
                            >
                              <Edit3 className="w-3 h-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => element.id && deleteElementMutation.mutate(element.id)}
                              disabled={deleteElementMutation.isPending}
                              data-testid={`button-delete-${element.key}`}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        {element.section && (
                          <div className="text-xs text-muted-foreground mb-1">
                            Section: {element.section}
                          </div>
                        )}
                        <div className="text-sm text-muted-foreground">
                          {getContentPreview(element)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Layout className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No content elements found for this page.</p>
                  <p className="text-sm">Click "Add Content" to get started.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Content Editor */}
        {(editingElement || isCreating) && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  {isCreating ? 'Create Content Element' : 'Edit Content Element'}
                </CardTitle>
              </CardHeader>
              <CardContent>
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
                              <Input 
                                {...field} 
                                placeholder="hero_title, nav_logo, etc."
                                data-testid="input-content-key"
                              />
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
                                <SelectTrigger data-testid="select-content-type">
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
                            <Input 
                              {...field} 
                              placeholder="hero, features, footer, etc."
                              data-testid="input-content-section"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Content Value Editor */}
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
                              <Input 
                                {...field}
                                placeholder="Enter content value..."
                                data-testid="input-content-value"
                              />
                            )}
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex gap-2 pt-4">
                      <Button
                        type="submit"
                        disabled={saveElementMutation.isPending}
                        data-testid="button-save-content"
                      >
                        {saveElementMutation.isPending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            Save Content
                          </>
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancel}
                        data-testid="button-cancel-edit"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default GlobalContentEditor;