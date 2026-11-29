import { compressUI } from './compress/ui.ts';
import { convertUI } from './convert/ui.ts';
import { cropUI } from './crop/ui.ts';
import { rotateUI } from './rotate/ui.ts';
import { pipelineUI } from './pipeline/ui.ts';
import { imagesToPdfUI } from './images-to-pdf/ui.ts';
import { mergeUI } from './merge/ui.ts';
import { expandUI } from './expand/ui.ts';
import { removeBackgroundUI } from './remove-background/ui.ts';
import { resizeUI } from './resize/ui.ts';
import { watermarkUI } from './watermark/ui.ts';
import { stripMetadataUI } from './strip-metadata/ui.ts';
import type { ToolUI } from './types.ts';

// Main-thread side; the counterpart of `runtimeRegistry.ts`. Keep both in the
// same order so the tool list reads the same everywhere.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registeredUIs: ToolUI<any>[] = [
  compressUI,
  convertUI,
  resizeUI,
  cropUI,
  rotateUI,
  mergeUI,
  expandUI,
  watermarkUI,
  stripMetadataUI,
  imagesToPdfUI,
  removeBackgroundUI,
  pipelineUI,
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getRegisteredUIs(): readonly ToolUI<any>[] {
  return registeredUIs;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getToolUIById(id: string): ToolUI<any> | undefined {
  return registeredUIs.find((tool) => tool.id === id);
}
