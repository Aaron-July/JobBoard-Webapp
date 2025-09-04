import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { useToast } from '@/hooks/use-toast';
import { Edit3, Eye, Save } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';

interface InlineEditContextType {
  isEditMode: boolean;
  toggleEditMode: () => void;
  saveContent: (contentId: string, content: string, contentType?: string) => Promise<void>;
  isAuthenticated: boolean;
}

const InlineEditContext = createContext<InlineEditContextType | undefined>(undefined);

export function useInlineEdit() {
  const context = useContext(InlineEditContext);
  if (!context) {
    throw new Error('useInlineEdit must be used within an InlineEditProvider');
  }
  return context;
}

interface InlineEditProviderProps {
  children: React.ReactNode;
  isAuthenticated?: boolean;
}

export function InlineEditProvider({ children, isAuthenticated = false }: InlineEditProviderProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const { toast } = useToast();

  const toggleEditMode = useCallback(() => {
    if (!isAuthenticated) {
      toast({
        title: "Access Denied",
        description: "You must be logged in as a developer to edit content.",
        variant: "destructive",
      });
      return;
    }
    setIsEditMode((prev) => !prev);
  }, [isAuthenticated, toast]);

  const saveContent = useCallback(async (contentId: string, content: string, contentType = 'text') => {
    if (!isAuthenticated) {
      throw new Error('Not authenticated');
    }

    try {
      await apiRequest('PUT', '/api/dev/cms/content', {
        key: contentId,
        value: content,
        type: contentType,
      });

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms/content'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms'] });

      toast({
        title: "Content Saved",
        description: "Your changes have been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: error instanceof Error ? error.message : "Failed to save content. Please try again.",
        variant: "destructive",
      });
      throw error; // Re-throw to keep editor open
    }
  }, [isAuthenticated, toast]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isAuthenticated) return;

      // Toggle edit mode with Ctrl+E
      if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        toggleEditMode();
      }

      // Exit edit mode with Escape
      if (e.key === 'Escape' && isEditMode) {
        setIsEditMode(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isAuthenticated, isEditMode, toggleEditMode]);

  const contextValue: InlineEditContextType = {
    isEditMode,
    toggleEditMode,
    saveContent,
    isAuthenticated,
  };

  return (
    <InlineEditContext.Provider value={contextValue}>
      {isAuthenticated && (
        <InlineEditToolbar 
          isEditMode={isEditMode} 
          onToggleEditMode={toggleEditMode} 
        />
      )}
      {children}
    </InlineEditContext.Provider>
  );
}

interface InlineEditToolbarProps {
  isEditMode: boolean;
  onToggleEditMode: () => void;
}

function InlineEditToolbar({ isEditMode, onToggleEditMode }: InlineEditToolbarProps) {
  return (
    <div className="fixed top-4 right-4 z-50 bg-background/95 backdrop-blur-sm border rounded-lg p-2 shadow-lg">
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground hidden sm:inline">
          Edit Mode:
        </span>
        <Toggle
          pressed={isEditMode}
          onPressedChange={onToggleEditMode}
          aria-label="Toggle edit mode"
          size="sm"
          data-testid="toggle-edit-mode"
        >
          {isEditMode ? (
            <Eye className="h-4 w-4" />
          ) : (
            <Edit3 className="h-4 w-4" />
          )}
        </Toggle>
        <span className="text-xs text-muted-foreground hidden sm:inline">
          {isEditMode ? 'Viewing' : 'Editing'}
        </span>
      </div>
      
      {isEditMode && (
        <div className="mt-2 pt-2 border-t text-xs text-muted-foreground">
          <div>Ctrl+E: Toggle edit mode</div>
          <div>Ctrl+Enter: Save changes</div>
          <div>Esc: Cancel editing</div>
        </div>
      )}
    </div>
  );
}