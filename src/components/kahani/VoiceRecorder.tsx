"use client";

import { useEffect, useRef, useState } from "react";
import { channel } from "@/lib/kahani";
import { useLanguage } from "./LanguageGate";

type State = "idle" | "recording" | "recorded" | "denied" | "unsupported";

function clock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Records in the browser and hands the file back to the contributor to send.
 *
 * Nothing is uploaded: the submission endpoint relays an email, which has no
 * room for an audio attachment from an anonymous public form. The recorder
 * exists so a contributor who would rather speak than type can still produce
 * the file on their phone, then attach it to an email or a WhatsApp message.
 */
export function VoiceRecorder() {
  const { t } = useLanguage();
  const [state, setState] = useState<State>("idle");
  const [url, setUrl] = useState<string | null>(null);
  const [extension, setExtension] = useState("webm");
  const [elapsed, setElapsed] = useState(0);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const urlRef = useRef<string | null>(null);

  // A blob URL outlives the component unless it is revoked by hand, and the
  // recording can sit in memory for the whole visit.
  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      recorderRef.current?.stream.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    if (state !== "recording") return;
    const id = setInterval(() => setElapsed((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, [state]);

  async function start() {
    // Checked on the press rather than on mount: a browser API is not
    // something the server can answer for, and the answer is only needed once
    // the visitor actually reaches for the microphone.
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setState("unsupported");
      return;
    }

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState("denied");
      return;
    }

    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setUrl(null);
    setElapsed(0);

    const recorder = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    recorder.onstop = () => {
      // Chrome records WebM, Safari MP4 — name the download after whatever
      // this browser actually produced so the file opens on the other end.
      const type = recorder.mimeType || "audio/webm";
      const blob = new Blob(chunks, { type });
      const next = URL.createObjectURL(blob);
      urlRef.current = next;
      setUrl(next);
      setExtension(type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm");
      stream.getTracks().forEach((track) => track.stop());
      setState("recorded");
    };

    recorderRef.current = recorder;
    recorder.start();
    setState("recording");
  }

  function stop() {
    recorderRef.current?.stop();
  }

  const button =
    "min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-sm transition-colors duration-200";

  if (state === "unsupported" || state === "denied") {
    return (
      <div className="rounded-xl border border-border bg-surface-2 p-4">
        <p className="text-sm leading-relaxed text-muted">
          {state === "denied" ? t.voice.denied : t.voice.unsupported}
        </p>
        <VoiceHandoff />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface-2 p-4">
      <div className="flex flex-wrap items-center gap-3">
        {state === "recording" ? (
          <button type="button" onClick={stop} className={`${button} bg-accent text-on-accent`}>
            {t.voice.stop}
          </button>
        ) : (
          <button
            type="button"
            onClick={start}
            className={`${button} border border-border-strong bg-surface text-fg hover:border-accent hover:text-accent`}
          >
            {state === "recorded" ? t.voice.again : t.voice.start}
          </button>
        )}

        {state === "recording" && (
          <span className="flex items-center gap-2 text-sm text-accent" aria-live="polite">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {t.voice.recording} {clock(elapsed)}
          </span>
        )}
      </div>

      {url && (
        <div className="kahani-panel mt-4 space-y-3">
          <p className="text-sm text-muted">{t.voice.ready}</p>
          <audio src={url} controls className="w-full" />
          <a
            href={url}
            download={`kahani-voice-note.${extension}`}
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 text-sm text-on-accent"
          >
            {t.voice.download}
          </a>
        </div>
      )}

      <VoiceHandoff />
    </div>
  );
}

/** Where the downloaded file should be sent, since the form cannot carry it. */
function VoiceHandoff() {
  const { t } = useLanguage();

  return (
    <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs leading-relaxed text-muted">
      <p>{t.voice.note}</p>
      <p>
        {t.voice.byEmail}{" "}
        <a href={`mailto:${channel.email}`} className="text-accent underline underline-offset-2">
          {channel.email}
        </a>
      </p>
      {channel.whatsapp && (
        <p>
          {t.voice.byWhatsapp}{" "}
          <a
            href={`https://wa.me/${channel.whatsapp}`}
            className="text-accent underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            +{channel.whatsapp}
          </a>
        </p>
      )}
    </div>
  );
}
