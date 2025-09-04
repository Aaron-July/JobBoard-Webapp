import { forwardRef, useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  readOnly?: boolean;
  minHeight?: number;
}

// Custom toolbar configuration for professional editing
const toolbarOptions = [
  [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
  [{ 'font': [] }],
  [{ 'size': ['small', false, 'large', 'huge'] }],
  ['bold', 'italic', 'underline', 'strike'],
  [{ 'color': [] }, { 'background': [] }],
  [{ 'script': 'sub' }, { 'script': 'super' }],
  [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
  [{ 'direction': 'rtl' }],
  [{ 'align': [] }],
  ['link', 'image', 'video'],
  ['blockquote', 'code-block'],
  ['clean']
];

const formats = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike', 'blockquote',
  'list', 'bullet', 'indent',
  'link', 'image', 'video',
  'align', 'color', 'background',
  'script', 'direction', 'code-block'
];

const RichTextEditor = forwardRef<ReactQuill, RichTextEditorProps>(
  ({ value, onChange, placeholder = "Start writing...", className, readOnly = false, minHeight = 200 }, ref) => {
    const quillRef = useRef<ReactQuill>(null);

    useEffect(() => {
      if (ref && 'current' in ref) {
        ref.current = quillRef.current;
      }
    }, [ref]);

    const modules = {
      toolbar: {
        container: toolbarOptions,
      },
      clipboard: {
        matchVisual: false,
      }
    };

    return (
      <div className={cn("rich-text-editor", className)}>
        <style dangerouslySetInnerHTML={{
          __html: `
            .rich-text-editor .ql-container {
              border-bottom-left-radius: 0.375rem;
              border-bottom-right-radius: 0.375rem;
              border: 1px solid rgb(226 232 240);
              min-height: ${minHeight}px;
            }
            
            .rich-text-editor .ql-toolbar {
              border-top-left-radius: 0.375rem;
              border-top-right-radius: 0.375rem;
              border: 1px solid rgb(226 232 240);
              border-bottom: none;
              background: rgb(248 250 252);
            }
            
            .rich-text-editor .ql-editor {
              min-height: ${minHeight}px;
              font-size: 14px;
              line-height: 1.6;
              color: rgb(51 65 85);
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            }
            
            .rich-text-editor .ql-editor.ql-blank::before {
              color: rgb(148 163 184);
              font-style: normal;
              opacity: 0.7;
            }
            
            .rich-text-editor .ql-toolbar .ql-stroke {
              stroke: rgb(71 85 105);
            }
            
            .rich-text-editor .ql-toolbar .ql-fill {
              fill: rgb(71 85 105);
            }
            
            .rich-text-editor .ql-toolbar .ql-picker-label {
              color: rgb(71 85 105);
            }
            
            .rich-text-editor .ql-toolbar button:hover {
              background: rgb(226 232 240);
            }
            
            .rich-text-editor .ql-toolbar button.ql-active {
              background: rgb(219 234 254);
              color: rgb(37 99 235);
            }
            
            .rich-text-editor .ql-editor h1 {
              font-size: 2rem;
              font-weight: 700;
              margin: 1rem 0 0.5rem 0;
              line-height: 1.2;
            }
            
            .rich-text-editor .ql-editor h2 {
              font-size: 1.5rem;
              font-weight: 600;
              margin: 0.875rem 0 0.5rem 0;
              line-height: 1.3;
            }
            
            .rich-text-editor .ql-editor h3 {
              font-size: 1.25rem;
              font-weight: 600;
              margin: 0.75rem 0 0.5rem 0;
              line-height: 1.4;
            }
            
            .rich-text-editor .ql-editor blockquote {
              border-left: 4px solid rgb(147 197 253);
              background: rgb(239 246 255);
              margin: 1rem 0;
              padding: 0.5rem 1rem;
              border-radius: 0.25rem;
            }
            
            .rich-text-editor .ql-editor ul, 
            .rich-text-editor .ql-editor ol {
              margin: 0.5rem 0;
              padding-left: 1.5rem;
            }
            
            .rich-text-editor .ql-editor li {
              margin: 0.25rem 0;
            }
            
            .rich-text-editor .ql-editor a {
              color: rgb(37 99 235);
              text-decoration: underline;
            }
            
            .rich-text-editor .ql-editor a:hover {
              color: rgb(29 78 216);
            }
            
            .rich-text-editor .ql-editor pre.ql-syntax {
              background: rgb(15 23 42);
              color: rgb(248 250 252);
              border-radius: 0.375rem;
              padding: 1rem;
              margin: 1rem 0;
              overflow-x: auto;
              font-size: 0.875rem;
              line-height: 1.5;
            }
            
            .rich-text-editor .ql-container.ql-snow:focus-within {
              border-color: rgb(59 130 246);
              box-shadow: 0 0 0 3px rgb(59 130 246 / 0.1);
            }
          `
        }} />
        
        <ReactQuill
          ref={quillRef}
          theme="snow"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          readOnly={readOnly}
          modules={modules}
          formats={formats}
          data-testid="rich-text-editor"
        />
      </div>
    );
  }
);

RichTextEditor.displayName = 'RichTextEditor';

export default RichTextEditor;