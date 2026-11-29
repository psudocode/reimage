import type { Env } from '../core/pipeline/types.ts';
import { compressRuntime } from './compress/runtime.ts';
import { convertRuntime } from './convert/runtime.ts';
import { cropRuntime } from './crop/runtime.ts';
import { rotateRuntime } from './rotate/runtime.ts';
import { createPipelineRuntime } from './pipeline/runtime.ts';
import { imagesToPdfRuntime } from './images-to-pdf/runtime.ts';
import { mergeRuntime } from './merge/runtime.ts';
import { expandRuntime } from './expand/runtime.ts';
import { removeBackgroundRuntime } from './remove-background/runtime.ts';
import { resizeRuntime } from './resize/runtime.ts';
import { watermarkRuntime } from './watermark/runtime.ts';
import { stripMetadataRuntime } from './strip-metadata/runtime.ts';
import type { ToolRuntime } from './types.ts';

// Worker side. Register a new tool's runtime here AND its UI in `uiRegistry.ts`
// (see technical.md, "Adding a new tool"). Never import React from this file or
// from any runtime module: `registry.test.ts` and ESLint both guard that.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registeredRuntimes: ToolRuntime<any>[] = [
  compressRuntime,
  convertRuntime,
  resizeRuntime,
  cropRuntime,
  rotateRuntime,
  mergeRuntime,
  expandRuntime,
  watermarkRuntime,
  stripMetadataRuntime,
  imagesToPdfRuntime,
  removeBackgroundRuntime,
  // Last: it runs the others, and may not run itself.
  createPipelineRuntime((id) => getToolRuntimeById(id)),
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getRegisteredRuntimes(): readonly ToolRuntime<any>[] {
  return registeredRuntimes;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getToolRuntimeById(id: string): ToolRuntime<any> | undefined {
  return registeredRuntimes.find((tool) => tool.id === id);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getSupportedRuntimes(env: Env): ToolRuntime<any>[] {
  return registeredRuntimes.filter((tool) => (tool.supports ? tool.supports(env) : true));
}
