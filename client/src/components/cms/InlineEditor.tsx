import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Edit3, Save, X, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InlineEditorProps {
  content: string;
  contentId: string;
  contentType: 'text' | 'textarea' | 'html';
  placeholder?: string;
  className?: string;
  isEditMode?: boolean;
  onSave: (contentId: string, newContent: string) => Promise<void>;
  onCancel?: () => void;
  disabled?: boolean;
  maxLength?: number;
  minHeight?: number;
}

export function InlineEditor({
  content,
  contentId,
  contentType = 'text',
  placeholder = 'Click to edit...',
  className,
  isEditMode: globalEditMode = false,
  onSave,
  onCancel,
  disabled = false,
  maxLength,
  minHeight = 100,
}: InlineEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(content);
  const [isSaving, setIsSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setEditValue(content);
  }, [content]);

  useEffect(() => {
    if (isEditing) {
      if (contentType === 'text' && inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
      } else if (contentType !== 'text' && textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.select();
      }
    }
  }, [isEditing, contentType]);

  const handleStartEdit = () => {
    if (disabled) return;
    setIsEditing(true);
    setEditValue(content);
  };

  const handleSave = async () => {
    if (isSaving || editValue.trim() === content) {
      handleCancel();
      return;
    }

    setIsSaving(true);
    try {
      await onSave(contentId, editValue.trim());
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save content:', error);
      // Keep editing mode open on error
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue(content);
    onCancel?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCancel();
    } else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSave();
    }
  };

  const renderContent = () => {
    if (contentType === 'html') {
      return (
        <div 
          className="prose prose-sm max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: content || placeholder }}
        />
      );
    }
    return content || placeholder;
  };

  const renderEditor = () => {
    const commonProps = {
      value: editValue,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setEditValue(e.target.value),
      onKeyDown: handleKeyDown,
      maxLength,
      className: "w-full",
      placeholder,
    };

    if (contentType === 'text') {
      return (
        <Input
          {...commonProps}
          ref={inputRef}
          data-testid={`input-inline-edit-${contentId}`}
        />
      );
    }

    return (
      <Textarea
        {...commonProps}
        ref={textareaRef}
        style={{ minHeight: `${minHeight}px` }}
        data-testid={`textarea-inline-edit-${contentId}`}
      />
    );
  };

  if (!isEditing && !globalEditMode) {
    return (
      <div 
        className={cn(
          "group relative min-h-[2rem] cursor-pointer transition-all duration-200",
          "hover:bg-accent/50 rounded-sm p-1 -m-1",
          !content && "text-muted-foreground italic",
          className
        )}
        onClick={handleStartEdit}
        data-testid={`text-inline-editable-${contentId}`}
      >
        {renderContent()}
        <Edit3 className="absolute -top-2 -right-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    );
  }

  if (!isEditing) {
    return (
      <div className={cn("group relative", className)}>
        <div className="flex items-center gap-2 p-1 rounded border border-dashed border-primary/30 bg-primary/5">
          <div className="flex-1 min-h-[2rem] flex items-center">
            {showPreview ? renderContent() : (
              <span className="text-sm text-muted-foreground">
                Click to edit: "{content?.slice(0, 50)}..."
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowPreview(!showPreview)}
              data-testid={`button-toggle-preview-${contentId}`}
            >
              {showPreview ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleStartEdit}
              data-testid={`button-start-edit-${contentId}`}
            >
              <Edit3 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className={cn("p-3 bg-background border-primary", className)}>
      <div className="space-y-3">
        {renderEditor()}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            {maxLength && (
              <span>
                {editValue.length} / {maxLength}
              </span>
            )}
            <span>Press Ctrl+Enter to save, Esc to cancel</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={handleSave}
            disabled={isSaving || !editValue.trim()}
            data-testid={`button-save-${contentId}`}
          >
            <Save className="h-3 w-3 mr-1" />
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleCancel}
            disabled={isSaving}
            data-testid={`button-cancel-${contentId}`}
          >
            <X className="h-3 w-3 mr-1" />
            Cancel
          </Button>
        </div>
      </div>
    </Card>
  );
}