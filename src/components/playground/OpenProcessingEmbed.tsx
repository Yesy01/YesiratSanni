"use client";

import { useId, useState } from "react";

export function OpenProcessingEmbed({ sketchId, title }: { sketchId: number; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const frameId = useId();

  return (
    <div className="sketch-embed">
      <button
        type="button"
        className="sketch-embed__toggle"
        aria-expanded={loaded}
        aria-controls={frameId}
        onClick={() => setLoaded(!loaded)}
      >
        {loaded ? "Unload sketch" : "Load sketch"}
      </button>
      <div id={frameId} hidden={!loaded}>
        {loaded && (
          <iframe
            className="sketch-embed__frame"
            title={title}
            src={`https://openprocessing.org/sketch/${sketchId}/embed/`}
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
