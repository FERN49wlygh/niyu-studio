// MediaPipe's WASM loader uses importScripts, which requires a classic worker.
self.onmessage = ({ data: moduleUrl }) => {
  self.onmessage = null;
  import(moduleUrl).catch(error => self.postMessage({ error: String(error) }));
};
