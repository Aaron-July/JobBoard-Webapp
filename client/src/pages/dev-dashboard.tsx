import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { InlineEditProvider } from "@/components/cms/InlineEditProvider";
import { MediaManager } from "@/components/cms/MediaManager";
import { EditableContent } from "@/components/cms/EditableContent";
import { useCmsContent } from "@/hooks/useCmsContent";
import GlobalContentEditor from "@/components/cms/GlobalContentEditor";
import GlobalSearch from "@/components/cms/GlobalSearch";
import { 
  Settings, 
  LogOut, 
  FileText, 
  Image, 
  Globe, 
  BarChart3,
  Edit,
  Trash2,
  Plus,
  Eye,
  Calendar,
  Tag,
  Database,
  Edit3,
  Layers,
  History,
  Monitor,
  Palette,
  Zap,
  Search
} from "lucide-react";

interface DevDashboardProps {}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  status: "draft" | "published" | "archived";
  publishedAt?: string;
  createdAt: string;
  tags: string[];
}

interface CmsContent {
  id: string;
  key: string;
  value: string;
  type: "text" | "html" | "json" | "image";
  description?: string;
  updatedAt: string;
}

interface MediaFile {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  alt?: string;
  uploadedAt: string;
}

export default function DevDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("overview");
  const [previewMode, setPreviewMode] = useState(false);

  // Check authentication
  const { data: authStatus, isLoading: authLoading, error: authError } = useQuery({
    queryKey: ["/api/dev/verify"],
    retry: false,
  });

  useEffect(() => {
    if (!authLoading && (authError || !authStatus)) {
      setLocation("/dev-access");
    }
  }, [authLoading, authError, authStatus, setLocation]);

  // Sample data queries (you'll implement these API endpoints)
  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ["/api/dev/blog-posts"],
    enabled: !!authStatus,
  });

  const { data: cmsContent = [] } = useQuery<CmsContent[]>({
    queryKey: ["/api/dev/cms-content"],
    enabled: !!authStatus,
  });

  const { data: mediaFiles = [] } = useQuery<MediaFile[]>({
    queryKey: ["/api/dev/media"],
    enabled: !!authStatus,
  });

  // Version history data
  const { data: contentVersions = [] } = useQuery<any[]>({
    queryKey: ["/api/dev/cms/versions"],
    enabled: !!authStatus,
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/dev/logout", {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Logout failed");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Logged out",
        description: "You have been logged out of the developer dashboard.",
      });
      setLocation("/dev-access");
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const togglePreviewMode = () => {
    setPreviewMode(!previewMode);
    toast({
      title: previewMode ? "Preview Mode Off" : "Preview Mode On",
      description: previewMode 
        ? "You're now viewing the live content"
        : "You're now viewing staged content",
    });
  };

  if (authLoading) {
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
    <InlineEditProvider isAuthenticated={!!authStatus}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Header */}
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Developer CMS</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">JobConnect Content Management</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Preview Mode Toggle */}
                <div className="flex items-center space-x-2">
                  <Monitor className="w-4 h-4 text-slate-500" />
                  <Switch
                    checked={previewMode}
                    onCheckedChange={togglePreviewMode}
                    aria-label="Toggle preview mode"
                    data-testid="switch-preview-mode"
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    {previewMode ? 'Preview' : 'Live'}
                  </span>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => setLocation("/")}
                  className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  data-testid="button-view-site"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  View Site
                </Button>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="content" className="flex items-center gap-2">
                <Edit3 className="w-4 h-4" />
                Content
              </TabsTrigger>
              <TabsTrigger value="global-editor" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Global Editor
              </TabsTrigger>
              <TabsTrigger value="global-search" className="flex items-center gap-2">
                <Search className="w-4 h-4" />
                Global Search
              </TabsTrigger>
              <TabsTrigger value="blog" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Blog Posts
              </TabsTrigger>
              <TabsTrigger value="media" className="flex items-center gap-2">
                <Image className="w-4 h-4" />
                Media
              </TabsTrigger>
              <TabsTrigger value="versions" className="flex items-center gap-2">
                <History className="w-4 h-4" />
                Versions
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Blog Posts</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{blogPosts.length}</div>
                    <p className="text-xs text-muted-foreground">
                      {blogPosts.filter(p => p.status === "published").length} published
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">CMS Content Items</CardTitle>
                    <Database className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{cmsContent.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Content blocks managed
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Media Files</CardTitle>
                    <Image className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mediaFiles.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Images and documents
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {(mediaFiles.reduce((total, file) => total + file.size, 0) / 1024 / 1024).toFixed(1)} MB
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Media storage
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">✨ New Features</CardTitle>
                    <Zap className="h-4 w-4 text-yellow-500" />
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Edit3 className="w-4 h-4 mr-2 text-green-500" />
                      Inline Content Editing
                    </div>
                    <div className="flex items-center text-sm">
                      <Monitor className="w-4 h-4 mr-2 text-blue-500" />
                      Preview & Staging Mode
                    </div>
                    <div className="flex items-center text-sm">
                      <Image className="w-4 h-4 mr-2 text-purple-500" />
                      Enhanced Media Manager
                    </div>
                    <div className="flex items-center text-sm">
                      <History className="w-4 h-4 mr-2 text-orange-500" />
                      Version History & Rollback
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("content")}
                      data-testid="button-quick-edit-content"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit Site Content
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setLocation("/dev-access/blog/new")}
                      data-testid="button-quick-new-post"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create Blog Post
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("media")}
                      data-testid="button-quick-manage-media"
                    >
                      <Image className="w-4 h-4 mr-2" />
                      Manage Media
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Inline Editing</span>
                      <Badge variant="default" className="bg-green-500">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Media Manager</span>
                      <Badge variant="default" className="bg-green-500">Enhanced</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Version Control</span>
                      <Badge variant="default" className="bg-green-500">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Preview Mode</span>
                      <Badge variant={previewMode ? "default" : "secondary"}>
                        {previewMode ? "On" : "Off"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 5).map((post) => (
                      <div key={post.id} className="flex items-center space-x-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <FileText className="w-5 h-5 text-slate-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{post.title}</p>
                          <p className="text-xs text-slate-500">
                            Created {new Date(post.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={post.status === "published" ? "default" : "secondary"}>
                          {post.status}
                        </Badge>
                      </div>
                    ))}
                    
                    {blogPosts.length === 0 && (
                      <div className="text-center py-8 text-slate-500">
                        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No blog posts yet. Create your first post!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Content Tab - Enhanced with Inline Editing */}
            <TabsContent value="content" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Site Content</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Manage your site content with inline editing and preview capabilities
                  </p>
                </div>
                <Button data-testid="button-add-content">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Content
                </Button>
              </div>
              
              {/* Content Demo Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    Live Content Editing Demo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Site Title</h4>
                      <EditableContent
                        contentKey="site.title"
                        defaultValue="JobConnect - Your Dream Job Awaits"
                        contentType="text"
                        placeholder="Enter site title..."
                        className="text-lg font-semibold"
                      />
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Welcome Message</h4>
                      <EditableContent
                        contentKey="home.welcome"
                        defaultValue="Welcome to JobConnect! Find your perfect job opportunity today."
                        contentType="textarea"
                        placeholder="Enter welcome message..."
                        minHeight={80}
                      />
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">About Us (HTML)</h4>
                      <EditableContent
                        contentKey="about.description"
                        defaultValue="<p>We are a <strong>leading job platform</strong> connecting talented professionals with amazing opportunities.</p>"
                        contentType="html"
                        placeholder="Enter about description..."
                        minHeight={120}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {cmsContent.map((content) => (
                      <div key={content.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium">{content.key}</h3>
                          <p className="text-sm text-slate-500 mt-1">{content.description}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline">{content.type}</Badge>
                            <span className="text-xs text-slate-400">
                              Updated {new Date(content.updatedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm" data-testid={`button-edit-${content.id}`}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" data-testid={`button-delete-${content.id}`}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    {cmsContent.length === 0 && (
                      <div className="text-center py-12">
                        <Database className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">No content items</h3>
                        <p className="text-slate-500 mt-2">Start managing your site content by adding content blocks.</p>
                        <Button className="mt-4">
                          <Plus className="w-4 h-4 mr-2" />
                          Add First Content
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Global Content Editor Tab */}
            <TabsContent value="global-editor" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Global Content Editor</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Edit site-wide content across all pages from one central location
                  </p>
                </div>
              </div>
              
              <GlobalContentEditor />
            </TabsContent>

            {/* Global Search Tab */}
            <TabsContent value="global-search" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Global Search</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Search and edit any content across your entire website
                  </p>
                </div>
              </div>
              
              <GlobalSearch />
            </TabsContent>

            {/* Blog Posts Tab */}
            <TabsContent value="blog" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Blog Posts</h2>
                <Button onClick={() => setLocation("/dev-access/blog/new")} data-testid="button-new-blog-post">
                  <Plus className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              </div>
              
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {blogPosts.map((post) => (
                      <div key={post.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium">{post.title}</h3>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-slate-500">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <Tag className="w-4 h-4 mr-1" />
                              {post.tags.length} tags
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={post.status === "published" ? "default" : "secondary"}>
                            {post.status}
                          </Badge>
                          <Button variant="ghost" size="sm" data-testid={`button-view-${post.id}`}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setLocation(`/dev-access/blog/${post.id}/edit`)}
                            data-testid={`button-edit-${post.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" data-testid={`button-delete-${post.id}`}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    {blogPosts.length === 0 && (
                      <div className="text-center py-12">
                        <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">No blog posts</h3>
                        <p className="text-slate-500 mt-2">Get started by creating your first blog post.</p>
                        <Button className="mt-4" onClick={() => setLocation("/dev-access/blog/new")}>
                          <Plus className="w-4 h-4 mr-2" />
                          Create First Post
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Enhanced Media Tab */}
            <TabsContent value="media" className="space-y-6">
              <MediaManager />
            </TabsContent>

            {/* Version History Tab */}
            <TabsContent value="versions" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Version History</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Track changes and rollback to previous versions
                  </p>
                </div>
                <Button variant="outline" data-testid="button-refresh-versions">
                  <History className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
              
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {contentVersions.length > 0 ? (
                      contentVersions.slice(0, 10).map((version: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <h3 className="font-medium">Content Update</h3>
                            <p className="text-sm text-slate-500 mt-1">
                              Version {version.version || index + 1} • {version.contentKey || 'Unknown Key'}
                            </p>
                            <span className="text-xs text-slate-400">
                              {version.createdAt ? new Date(version.createdAt).toLocaleString() : 'Unknown date'}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" data-testid={`button-view-version-${index}`}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" data-testid={`button-restore-version-${index}`}>
                              <History className="w-4 h-4 mr-1" />
                              Restore
                            </Button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12">
                        <History className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">No version history</h3>
                        <p className="text-slate-500 mt-2">Start editing content to build version history.</p>
                        <Button className="mt-4" onClick={() => setActiveTab("content")}>
                          <Edit3 className="w-4 h-4 mr-2" />
                          Start Editing
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <h2 className="text-2xl font-bold">Settings</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>CMS Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Inline Editing</h4>
                        <p className="text-sm text-slate-500">Edit content directly on the page</p>
                      </div>
                      <Badge variant="default" className="bg-green-500">Enabled</Badge>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Version Control</h4>
                        <p className="text-sm text-slate-500">Track changes and rollback support</p>
                      </div>
                      <Badge variant="default" className="bg-green-500">Active</Badge>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Media Manager</h4>
                        <p className="text-sm text-slate-500">Enhanced file management</p>
                      </div>
                      <Badge variant="default" className="bg-purple-500">Enhanced</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Developer Access</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-medium">Current Session</h4>
                      <p className="text-sm text-slate-500">
                        You are logged in as a developer. This session will expire in 24 hours.
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                      <h4 className="font-medium">Quick Actions</h4>
                      <div className="flex space-x-2">
                        <Button variant="outline" onClick={() => window.location.reload()}>
                          Refresh Dashboard
                        </Button>
                        <Button variant="outline" onClick={handleLogout}>
                          End Session
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </InlineEditProvider>
  );
}