import * as ort from 'onnxruntime-web/wasm';
import { MODEL_INPUT_SIZE, readModel } from './model.ts';

/**
 * Lazy ONNX session, one per worker. Loaded from `runtime.ts` with a dynamic
 * import so the ~15 MiB runtime never touches the worker's own bundle.
 */
let session: Promise<ort.InferenceSession> | undefined;

function getSession(): Promise<ort.InferenceSession> {
  session ??= (async () => {
    // Copied to dist/ort/ by vite-plugin-static-copy. Only the plain CPU build (14 MiB)
    // is shipped: the WebGPU build is over Cloudflare Pages' 25 MiB per-file limit.
    ort.env.wasm.wasmPaths = '/ort/';
    // COOP/COEP headers (public/_headers) enable SharedArrayBuffer, so use threads.
    ort.env.wasm.numThreads = Math.min(4, navigator.hardwareConcurrency || 1);
    const model = await readModel();
    return ort.InferenceSession.create(new Uint8Array(model), {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    });
  })().catch((error: unknown) => {
    session = undefined; // allow a retry, e.g. after the model finishes downloading
    throw error;
  });
  return session;
}

/** Runs the model on a 1024x1024 CHW tensor; returns the 1024x1024 mask. */
export async function infer(input: Float32Array): Promise<Float32Array> {
  const active = await getSession();
  const tensor = new ort.Tensor('float32', input, [1, 3, MODEL_INPUT_SIZE, MODEL_INPUT_SIZE]);
  // The model has many side outputs; ask only for the first (the final mask).
  const outputName = active.outputNames[0]!;
  const results = await active.run({ [active.inputNames[0]!]: tensor }, [outputName]);
  const output = results[outputName]!;
  return output.data as Float32Array;
}
