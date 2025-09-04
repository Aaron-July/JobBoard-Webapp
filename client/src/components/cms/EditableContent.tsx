import { InlineEditor } from './InlineEditor';
import { useInlineEdit } from './InlineEditProvider';
import { useCmsContent, useUpdateCmsContent } from '@/hooks/useCmsContent';

interface EditableContentProps {
  contentKey: string;
  defaultValue?: string;
  contentType?: 'text' | 'textarea' | 'html';
  placeholder?: string;
  className?: string;
  maxLength?: number;
  minHeight?: number;
  as?: React.ElementType;
  children?: (content: string) => React.ReactNode;
}

/**
 * A wrapper component that makes any content editable inline when edit mode is enabled
 */
export function EditableContent({
  contentKey,
  defaultValue = '',
  contentType = 'text',
  placeholder = 'Click to edit...',
  className,
  maxLength,
  minHeight,
  as: Component = 'div',
  children,
}: EditableContentProps) {
  const { isEditMode, isAuthenticated } = useInlineEdit();
  const updateContentMutation = useUpdateCmsContent();
  const { data: content } = useCmsContent(contentKey);

  const currentValue = content?.value || defaultValue;

  const handleSave = async (contentId: string, newContent: string) => {
    await updateContentMutation.mutateAsync({
      key: contentId,
      value: newContent,
      type: contentType,
    });
  };

  // If authenticated and edit mode is enabled, show the inline editor
  if (isAuthenticated && (isEditMode || content !== undefined)) {
    return (
      <InlineEditor
        content={currentValue}
        contentId={contentKey}
        contentType={contentType}
        placeholder={placeholder}
        className={className}
        isEditMode={isEditMode}
        onSave={handleSave}
        maxLength={maxLength}
        minHeight={minHeight}
      />
    );
  }

  // For non-authenticated users, just render the content normally
  if (children) {
    return <>{children(currentValue)}</>;
  }

  if (contentType === 'html') {
    return (
      <Component
        className={className}
        dangerouslySetInnerHTML={{ __html: currentValue || placeholder }}
      />
    );
  }

  return (
    <Component className={className}>
      {currentValue || placeholder}
    </Component>
  );
}

/**
 * Convenience components for common use cases
 */
export function EditableText({ contentKey, ...props }: Omit<EditableContentProps, 'contentType'>) {
  return <EditableContent {...props} contentKey={contentKey} contentType="text" />;
}

export function EditableTextarea({ contentKey, ...props }: Omit<EditableContentProps, 'contentType'>) {
  return <EditableContent {...props} contentKey={contentKey} contentType="textarea" />;
}

export function EditableHtml({ contentKey, ...props }: Omit<EditableContentProps, 'contentType'>) {
  return <EditableContent {...props} contentKey={contentKey} contentType="html" />;
}