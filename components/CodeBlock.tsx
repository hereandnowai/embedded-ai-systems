
import React, { useState } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { ClipboardCheckIcon } from './icons/ClipboardCheckIcon';


interface CodeBlockProps {
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-gray-900 rounded-lg relative group">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-2 bg-brand-border text-brand-text-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none"
        aria-label="Copy code"
      >
        {copied ? (
          <ClipboardCheckIcon className="w-5 h-5 text-green-400" />
        ) : (
          <ClipboardIcon className="w-5 h-5" />
        )}
      </button>
      <pre className="p-4 text-sm text-brand-text-light overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
