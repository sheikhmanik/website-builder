import { create } from "zustand";

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
}

interface PageState {
  pages: Page[];
  addPage: (title: string) => void;
  updatePage: (slug: string, content: string) => void;
}

export const usePages = create<PageState>((set, get) => ({
  pages: [
    { id: "1", title: "Home", slug: "home", content: "Welcome to Home Page!" },
  ],

  addPage: (title) => {
    const slug = title.toLowerCase().replace(/\s+/g, "-");
    const newPage = {
      id: crypto.randomUUID(),
      title,
      slug,
      content: "",
    };
    set({ pages: [...get().pages, newPage] });
  },

  updatePage: (slug, content) => {
    set({
      pages: get().pages.map((p) =>
        p.slug === slug ? { ...p, content } : p
      ),
    });
  },
}));