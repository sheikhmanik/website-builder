"use client";

import { useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";

import { PageContentProvider } from "../store/PageContent";
import { FontProvider } from "../store/FontContext";
import { ThemeProvider } from "../store/ThemeContext";
import { ModalProvider } from "../store/Modal";

export default function IframePreview({
  children,
  width,
}: {
  children: React.ReactNode;
  width: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument!;
    doc.open();
    doc.write("<!DOCTYPE html><html><head></head><body></body></html>");
    doc.close();

    const root = createRoot(doc.body);

    // RENDER WITH ALL PROVIDERS AGAIN INSIDE IFRAME
    root.render(
      <PageContentProvider>
        <FontProvider>
          <ThemeProvider>
            <ModalProvider>
              {children}
            </ModalProvider>
          </ThemeProvider>
        </FontProvider>
      </PageContentProvider>
    );
  }, [children]);

  return (
    <iframe
      ref={iframeRef}
      style={{
        width,
        height: "100vh",
        border: "1px solid #ccc",
        background: "white",
      }}
    />
  );
}