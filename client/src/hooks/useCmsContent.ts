import { useQuery, useMutation } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';
import type { CmsContent, InsertCmsContent } from '@shared/schema';

/**
 * Custom hook for fetching CMS content
 */
export function useCmsContent(key?: string) {
  return useQuery({
    queryKey: key ? ['/api/dev/cms/content', key] : ['/api/dev/cms/content'],
    queryFn: async () => {
      const url = key ? `/api/dev/cms/content/${key}` : '/api/dev/cms/content';
      const response = await apiRequest('GET', url);
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
}

/**
 * Custom hook for updating CMS content with optimistic updates
 */
export function useUpdateCmsContent() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ key, value, type = 'text' }: { key: string; value: string; type?: string }) => {
      return apiRequest('PUT', '/api/dev/cms/content', { key, value, type });
    },
    onMutate: async ({ key, value, type }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['/api/dev/cms/content'] });
      await queryClient.cancelQueries({ queryKey: ['/api/dev/cms/content', key] });

      // Snapshot previous values
      const previousContent = queryClient.getQueryData(['/api/dev/cms/content']);
      const previousSingleContent = queryClient.getQueryData(['/api/dev/cms/content', key]);

      // Optimistically update
      if (Array.isArray(previousContent)) {
        const updatedContent = previousContent.map((item: CmsContent) =>
          item.key === key ? { ...item, value, type, updatedAt: new Date().toISOString() } : item
        );
        queryClient.setQueryData(['/api/dev/cms/content'], updatedContent);
      }

      if (previousSingleContent) {
        queryClient.setQueryData(
          ['/api/dev/cms/content', key],
          { ...previousSingleContent, value, type, updatedAt: new Date().toISOString() }
        );
      }

      return { previousContent, previousSingleContent };
    },
    onError: (error, variables, context) => {
      // Rollback on error
      if (context?.previousContent) {
        queryClient.setQueryData(['/api/dev/cms/content'], context.previousContent);
      }
      if (context?.previousSingleContent) {
        queryClient.setQueryData(['/api/dev/cms/content', variables.key], context.previousSingleContent);
      }

      toast({
        title: "Update Failed",
        description: error instanceof Error ? error.message : "Failed to update content",
        variant: "destructive",
      });
    },
    onSuccess: (data, variables) => {
      toast({
        title: "Content Updated",
        description: `Successfully updated "${variables.key}"`,
      });
    },
    onSettled: () => {
      // Always refetch after mutation settles
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms/content'] });
    },
  });
}

/**
 * Custom hook for creating new CMS content
 */
export function useCreateCmsContent() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertCmsContent) => {
      return apiRequest('POST', '/api/dev/cms/content', data);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms/content'] });
      toast({
        title: "Content Created",
        description: `Successfully created "${variables.key}"`,
      });
    },
    onError: (error) => {
      toast({
        title: "Creation Failed",
        description: error instanceof Error ? error.message : "Failed to create content",
        variant: "destructive",
      });
    },
  });
}

/**
 * Custom hook for deleting CMS content
 */
export function useDeleteCmsContent() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (key: string) => {
      return apiRequest('DELETE', `/api/dev/cms/content/${key}`);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/dev/cms/content'] });
      toast({
        title: "Content Deleted",
        description: `Successfully deleted "${variables}"`,
      });
    },
    onError: (error) => {
      toast({
        title: "Deletion Failed",
        description: error instanceof Error ? error.message : "Failed to delete content",
        variant: "destructive",
      });
    },
  });
}

/**
 * Helper hook to get a single content value by key
 */
export function useCmsContentValue(key: string, defaultValue: string = '') {
  const { data: content } = useCmsContent(key);
  
  if (Array.isArray(content)) {
    const item = content.find(c => c.key === key);
    return item?.value || defaultValue;
  }
  
  return (content as CmsContent | undefined)?.value || defaultValue;
}