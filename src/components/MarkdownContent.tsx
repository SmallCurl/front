import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';

export const MarkdownContent = ({ content, className = '' }: { content: string; className?: string }) => (
  <ReactMarkdown
    className={`markdown-content ${className}`.trim()}
    remarkPlugins={[gfm]}
    components={{
      h1({ children }) {
        return <h1 className='text-cTertiary font-semibold text-3xl mt-6 first:mt-0'>{children}</h1>;
      },
      h2({ children }) {
        return <h2 className='text-cTertiary text-2xl mt-6'>{children}</h2>;
      },
      h3({ children }) {
        return <h3 className='text-cTertiary text-xl mt-4'>{children}</h3>;
      },
      h4({ children }) {
        return <h4 className='text-cTertiary text-lg mt-3'>{children}</h4>;
      },
      p({ children }) {
        return <p className='text-slate-200 leading-relaxed my-3'>{children}</p>;
      },
      ul({ children }) {
        return <ul className='list-disc list-inside text-slate-200 space-y-1 my-3'>{children}</ul>;
      },
      ol({ children }) {
        return <ol className='list-decimal list-inside text-slate-200 space-y-1 my-3'>{children}</ol>;
      },
      li({ children }) {
        return <li className='text-slate-200'>{children}</li>;
      },
      code({ className, children, ...props }) {
        const inline = !className;
        if (inline) {
          return (
            <code className='text-cTertiary bg-black/40 px-1.5 py-0.5 rounded text-sm' {...props}>
              {children}
            </code>
          );
        }
        return (
          <code className={`block text-sm ${className ?? ''}`} {...props}>
            {children}
          </code>
        );
      },
      pre({ children }) {
        return (
          <pre className='bg-black/50 border border-slate-600/50 rounded-lg p-4 overflow-x-auto my-4 text-sm text-emerald-200/90'>
            {children}
          </pre>
        );
      },
      table({ children }) {
        return (
          <div className='overflow-x-auto my-4'>
            <table className='table w-auto bg-cSecondary shadow-xl text-md'>{children}</table>
          </div>
        );
      },
      a({ href, children }) {
        return (
          <a
            href={href}
            className='text-cTertiary hover:text-cQuaternary underline'
            target='_blank'
            rel='noopener noreferrer'
          >
            {children}
          </a>
        );
      },
    }}
  >
    {content}
  </ReactMarkdown>
);
