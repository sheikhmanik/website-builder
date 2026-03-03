"use client";

import IframePreview from "./iFrame";
import { usePageContent } from "../store/PageContent";

export default function PreviewWrapper({ children }: { children: React.ReactNode }) {
  
  const { previewMode } = usePageContent();

  const width = {
    normal: "100%",
    desktop: "1440px",
    tablet: "768px",
    mobile: "375px",
  }[previewMode];

  return (
    <>

      {previewMode === "normal" && (
        <div className="w-full">{children}</div>
      )}

      {previewMode !== "normal" && (
        <div className="flex justify-center bg-gray-200 p-4 h-screen">
          <IframePreview width={width}>
            {children}
          </IframePreview>
        </div>
      )}
    </>
  );
}