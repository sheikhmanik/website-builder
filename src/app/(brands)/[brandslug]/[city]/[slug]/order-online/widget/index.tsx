import React from "react";
import { createRoot } from "react-dom/client";
import App from "@/app/page"; // your main ordering component

export function mountOrderingApp(el: HTMLElement, config: any) {
  const root = createRoot(el);
  root.render(<App {...config} />);
}
