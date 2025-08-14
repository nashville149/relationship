'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

// Load ReactQuill dynamically, no SSR
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

export default function Editor({ value, onChange }) {
  const [modules, setModules] = useState({});

  useEffect(() => {
    // Import quill and quill-emoji inside useEffect so only runs client-side
    (async () => {
      const Quill = (await import('quill')).default;
      const { ToolbarEmoji, ShortNameEmoji } = await import('quill-emoji');
      await import('quill-emoji/dist/quill-emoji.css');

      Quill.register('modules/emoji-toolbar', ToolbarEmoji);
      Quill.register('modules/emoji-shortname', ShortNameEmoji);

      setModules({
        toolbar: [
          ['bold', 'italic', 'underline'],
          ['emoji'],
        ],
        'emoji-toolbar': true,
        'emoji-shortname': true,
      });
    })();
  }, []);

  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      modules={modules}
    />
  );
}
