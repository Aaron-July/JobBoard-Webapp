import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import RichTextEditor from "@/components/cms/RichTextEditor";
import SEOSettings from "@/components/cms/SEOSettings";
import { MediaPicker } from "@/components/cms/MediaPicker";
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  FileText, 
  Tag,
  Calendar,
  Globe,
  X,
  Plus
} from "lucide-react";

const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  slug: z.string().min(1, "Slug is required").max(200, "Slug too long"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().max(500, "Excerpt too long").optional(),
  status: z.enum(["draft", "published", "archived"]),
  tags: z.array(z.string()).default([]),
  featuredImage: z.string().optional(),
  // Enhanced SEO fields
  metaTitle: z.string().max(60, "Meta title too long").optional(),
  metaDescription: z.string().max(160, "Meta description too long").optional(),
  metaKeywords: z.string().optional(),
  ogTitle: z.string().max(60, "OpenGraph title too long").optional(),
  ogDescription: z.string().max(160, "OpenGraph description too long").optional(),
  ogImage: z.string().url("Invalid image URL").optional(),
  canonicalUrl: z.string().url("Invalid URL").optional(),
  robots: z.string().default("index,follow"),
});

type BlogPostForm = z.infer<typeof blogPostSchema>;

interface BlogEditorProps {
  postId?: string;
}

export default function BlogEditor() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newTag, setNewTag] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const isEditing = !!params?.id;
  const postId = params?.id;

  const form = useForm<BlogPostForm>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: {
      title: "",
      slug: "",
      content: "",
      excerpt: "",
      status: "draft",
      tags: [],
      featuredImage: "",
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
      canonicalUrl: "",
      robots: "index,follow",
    },
  });

  // Check developer authentication
  const { data: authStatus, isLoading: authLoading, error: authError } = useQuery({
    queryKey: ["/api/dev/verify"],
    retry: false,
  });

  // Fetch existing blog post if editing
  const { data: blogPost, isLoading: postLoading } = useQuery({
    queryKey: ["/api/dev/blog-posts", postId],
    enabled: isEditing && !!authStatus,
    queryFn: async () => {
      const response = await fetch(`/api/dev/blog-posts/${postId}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch blog post");
      return response.json();
    },
  });

  // Set form values when editing
  useEffect(() => {
    if (blogPost && isEditing) {
      form.reset({
        title: blogPost.title || "",
        slug: blogPost.slug || "",
        content: blogPost.content || "",
        excerpt: blogPost.excerpt || "",
        status: blogPost.status || "draft",
        tags: blogPost.tags || [],
        featuredImage: blogPost.featuredImage || "",
        metaTitle: blogPost.metaTitle || "",
        metaDescription: blogPost.metaDescription || "",
        metaKeywords: blogPost.metaKeywords || "",
        ogTitle: blogPost.ogTitle || "",
        ogDescription: blogPost.ogDescription || "",
        ogImage: blogPost.ogImage || "",
        canonicalUrl: blogPost.canonicalUrl || "",
        robots: blogPost.robots || "index,follow",
      });
      setTags(blogPost.tags || []);
    }
  }, [blogPost, isEditing, form]);

  // Generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  // Watch title changes to auto-generate slug
  const titleValue = form.watch("title");
  useEffect(() => {
    if (titleValue && !isEditing) {
      const slug = generateSlug(titleValue);
      form.setValue("slug", slug);
    }
  }, [titleValue, isEditing, form]);

  // Create/Update blog post mutation
  const saveMutation = useMutation({
    mutationFn: async (data: BlogPostForm) => {
      const url = isEditing ? `/api/dev/blog-posts/${postId}` : "/api/dev/blog-posts";
      const method = isEditing ? "PUT" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ ...data, tags }),
      });

      if (!response.ok) {
        throw new Error("Failed to save blog post");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: isEditing ? "Post Updated" : "Post Created",
        description: `Your blog post has been ${isEditing ? "updated" : "created"} successfully.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/dev/blog-posts"] });
      setLocation("/dev-access/dashboard");
    },
    onError: (error: any) => {
      console.error("Save blog post error:", error);
      toast({
        title: "Error",
        description: "Failed to save the blog post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      const updatedTags = [...tags, newTag.trim()];
      setTags(updatedTags);
      form.setValue("tags", updatedTags);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    const updatedTags = tags.filter(tag => tag !== tagToRemove);
    setTags(updatedTags);
    form.setValue("tags", updatedTags);
  };

  const onSubmit = (data: BlogPostForm) => {
    saveMutation.mutate(data);
  };

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && (authError || !authStatus)) {
      setLocation("/dev-access");
    }
  }, [authLoading, authError, authStatus, setLocation]);

  if (authLoading || postLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!authStatus) {
    return null; // Redirecting...
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => setLocation("/dev-access/dashboard")}
                className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {isEditing ? "Edit Blog Post" : "Create Blog Post"}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {isEditing ? "Update your existing post" : "Write a new blog post"}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                form="blog-post-form"
                disabled={saveMutation.isPending}
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button
                type="submit"
                form="blog-post-form"
                disabled={saveMutation.isPending}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {saveMutation.isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {isEditing ? "Update Post" : "Create Post"}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-2">
            <Form {...form}>
              <form id="blog-post-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Post Content
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter your blog post title"
                              className="text-lg font-medium"
                              data-testid="input-blog-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="slug"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>URL Slug *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="post-url-slug"
                              data-testid="input-blog-slug"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="excerpt"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Excerpt</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="Brief description of your post (optional)"
                              rows={3}
                              data-testid="textarea-blog-excerpt"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Content *</FormLabel>
                          <FormControl>
                            <RichTextEditor
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Write your blog post content here..."
                              minHeight={400}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              </form>
            </Form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Publish Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-blog-status">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="published">Published</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-2">
                  <FormLabel>Featured Image</FormLabel>
                  <MediaPicker
                    onSelect={(fileOrUrl) => {
                      const url = typeof fileOrUrl === 'string' ? fileOrUrl : fileOrUrl.url;
                      form.setValue('featuredImage', url);
                    }}
                    currentValue={form.watch('featuredImage') || ''}
                    placeholder="Select Featured Image"
                    allowUrl={true}
                    fileTypes={['image/*']}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  Tags
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add a tag"
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    data-testid="input-new-tag"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addTag}
                    data-testid="button-add-tag"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-red-500"
                        data-testid={`button-remove-tag-${index}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* SEO Settings */}
            <Card>
              <CardHeader>
                <CardTitle>SEO Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="meta-title">Meta Title</Label>
                    <Input
                      id="meta-title"
                      value={form.watch('metaTitle') || ''}
                      onChange={(e) => form.setValue('metaTitle', e.target.value)}
                      placeholder="SEO optimized title (max 60 chars)"
                      maxLength={60}
                      data-testid="input-meta-title"
                    />
                    <div className="text-xs text-muted-foreground mt-1">
                      {(form.watch('metaTitle') || '').length}/60 characters
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="meta-description">Meta Description</Label>
                    <Textarea
                      id="meta-description"
                      value={form.watch('metaDescription') || ''}
                      onChange={(e) => form.setValue('metaDescription', e.target.value)}
                      placeholder="Brief description for search results (max 160 chars)"
                      maxLength={160}
                      rows={3}
                      data-testid="textarea-meta-description"
                    />
                    <div className="text-xs text-muted-foreground mt-1">
                      {(form.watch('metaDescription') || '').length}/160 characters
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="og-image">OpenGraph Image</Label>
                    <MediaPicker
                      onSelect={(fileOrUrl) => {
                        const url = typeof fileOrUrl === 'string' ? fileOrUrl : fileOrUrl.url;
                        form.setValue('ogImage', url);
                      }}
                      currentValue={form.watch('ogImage') || ''}
                      placeholder="Select Social Media Image"
                      allowUrl={true}
                      fileTypes={['image/*']}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}