import {useEffect, useRef, useState, type PointerEvent} from "react";
import {ClipboardCheck, Pause, Play} from "lucide-react";
import {rows, readArea, type Point} from "./postcardText";

function point(event: PointerEvent): Point {
  const box = event.currentTarget.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(950, (event.clientX - box.left) * 950 / box.width)),
    y: Math.max(0, Math.min(475, (event.clientY - box.top) * 475 / box.height)),
  };
}

export default function Postcard() {
  const [demo, setDemo] = useState<"ready" | "playing" | "idle">("ready");
  const photo = useRef<HTMLImageElement>(null);
  const [drag, setDrag] = useState<{id: number, start: Point, end: Point} | null>(null);
  const [fallback, setFallback] = useState("");
  const [message, setMessage] = useState("");
  const request = useRef(0);

  useEffect(() => {
    const image = photo.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && image.naturalWidth && !motion.matches) {
        setDemo(state => state === "ready" ? "playing" : state);
      }
    }, {threshold: 0.5});
    function watch() { observer.observe(image); }
    function stop() { if (motion.matches) setDemo("idle"); }
    stop();
    motion.addEventListener("change", stop);
    if (image.complete) watch();
    else image.addEventListener("load", watch);
    return () => {
      observer.disconnect();
      image.removeEventListener("load", watch);
      motion.removeEventListener("change", stop);
    };
  }, []);

  useEffect(() => {
    if (!message || fallback) return;
    const timeout = window.setTimeout(() => setMessage(""), 1600);
    return () => window.clearTimeout(timeout);
  }, [message, fallback]);

  async function copy(text: string) {
    const id = ++request.current;
    setDrag(null);
    setFallback("");
    setMessage("");
    if (!text) {
      setMessage("No text selected");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      if (id === request.current) setMessage("Copied");
    } catch {
      if (id !== request.current) return;
      setFallback(text);
      setMessage("Clipboard blocked. Select and copy the text below.");
    }
  }

  return <figure onKeyDown={event => {
    if (event.key === "Escape") {
      setDrag(null);
      setDemo("idle");
    }
  }}>
    <div className="sample">
      <img ref={photo} src="/kochi.jpg" width="950" height="475" draggable={false} alt="A Fort Kochi postcard showing a boat moored by palm trees."/>
      <div className="surface" tabIndex={-1} onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        ++request.current;
        setFallback("");
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.focus({preventScroll: true});
        setMessage("");
        const start = point(event);
        setDrag({id: event.pointerId, start, end: start});
      }} onPointerMove={event => {
        if (drag?.id === event.pointerId) setDrag({...drag, end: point(event)});
      }} onLostPointerCapture={() => setDrag(null)} onPointerUp={event => {
        if (drag?.id === event.pointerId) copy(readArea(drag.start, point(event)));
      }}>
        {demo === "playing" && !drag && !message && <div className="walkthrough" aria-hidden="true">
          <div className="demo-box">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="M12 1v22M1 12h22" stroke="white" strokeWidth="4"/>
              <path d="M12 2v20M2 12h20" stroke="black" strokeWidth="2"/>
            </svg>
          </div>
          <div className="demo-receipt"><ClipboardCheck size={20}/></div>
        </div>}
        {rows.map(([top, bottom, line, xs]) => (
          <button key={line} className="postcard-line" aria-label={`Copy “${line}”`}
            onClick={() => copy(line)} style={{
              top: top / 4.75 + "%", height: (bottom - top) / 4.75 + "%",
              left: xs[0] / 9.5 + "%", width: (xs[xs.length - 1] - xs[0]) / 9.5 + "%"
            }}/>
        ))}
        {drag && <div className="selection" style={{
          left: Math.min(drag.start.x,drag.end.x)/9.5+"%",
          top: Math.min(drag.start.y,drag.end.y)/4.75+"%",
          width: Math.abs(drag.start.x-drag.end.x)/9.5+"%",
          height: Math.abs(drag.start.y-drag.end.y)/4.75+"%"
        }}/>}
      </div>
    </div>
    <figcaption>
      <span role="status">{message || "Drag over words or tap a line to copy."}</span>
      <button className="motion" aria-label={demo === "playing" ? "Pause animation" : "Start animation"} onClick={() => {
        setMessage("");
        setFallback("");
        setDemo(demo === "playing" ? "idle" : "playing");
      }}>{demo === "playing" ? <Pause size={16}/> : <Play size={16}/>}</button>
    </figcaption>
    {fallback && <p className="manual-copy">{fallback}</p>}
  </figure>;
}
