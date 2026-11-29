import { useState } from 'react';
import { Editor } from '../editor/Editor.tsx';
import { browserWorkspaceDeps, useWorkspace, type WorkspaceDeps } from './useWorkspace.ts';

/**
 * Entry point of the app body. Displays the full working area layout immediately,
 * with an empty state inside the canvas when no images have been loaded yet,
 * ensuring no layout shift after upload.
 */
export function Workspace({ deps = browserWorkspaceDeps }: { deps?: WorkspaceDeps }) {
  const workspace = useWorkspace(deps);
  const [skipped, setSkipped] = useState(0);

  const handleFiles = (files: File[]) => {
    setSkipped(workspace.addFiles(files).rejected);
  };

  return <Editor workspace={workspace} onFiles={handleFiles} skipped={skipped} />;
}
