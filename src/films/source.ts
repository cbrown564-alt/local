// Some static hosts return 200 even for byte ranges. Chrome then treats the
// stream as unseekable. A local blob gives these short clips a seekable source.
export function filmSource(video: HTMLVideoElement) {
  let pending: AbortController | undefined;
  let url = "";
  return async (source: string) => {
    pending?.abort();
    const request = pending = new AbortController();
    if (url) URL.revokeObjectURL(url);
    url = "";
    video.removeAttribute("src");
    video.load();
    try {
      const response = await fetch(source, {signal: request.signal});
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.blob();
      if (request.signal.aborted) return;
      url = URL.createObjectURL(data);
      video.preload = "auto";
      video.src = url;
      video.load();
    } catch {
      if (!request.signal.aborted) video.dispatchEvent(new Event("error"));
    }
  };
}
