import { useTheme } from "../theme/ThemeContext";

export default function Form() {

  const { theme } = useTheme();

    return (
      <>
        <div className="mb-4 flex items-center justify-center gap-3 w-full">
          <div className="flex-1">
            <input
              type="text"
              id="firstname"
              placeholder="Firstname *"
              className="px-4 py-3 mt-1 block w-full border border-[var(--border)] rounded-md shadow-sm focus:border-[var(--button-bg)] focus:ring-[var(--button-bg)]"
            />
          </div>
          <div className="flex-1">
            <input
              type="text"
              id="lastname"
              placeholder="Lastname *"
              className="px-4 py-3 mt-1 block w-full border border-[var(--border)] rounded-md shadow-sm focus:border-[var(--button-bg)] focus:ring-[var(--button-bg)]"
            />
          </div>
        </div>
  
        <div className="mb-4 w-full">
          <input
            type="text"
            id="email"
            placeholder="Email *"
            className="px-4 py-3 mt-1 block w-full border border-[var(--border)] rounded-md shadow-sm focus:border-[var(--button-bg)] focus:ring-[var(--button-bg)]"
          />
        </div>
  
        <div className="mb-4 w-full">
          <textarea
            id="message"
            rows={4}
            placeholder="Message *"
            className="px-4 py-3 mt-1 block w-full min-h-32 max-h-60 border border-[var(--border)] rounded-md shadow-sm focus:border-[var(--button-bg)] focus:ring-[var(--button-bg)]"
          ></textarea>
        </div>
  
        <button className="w-full py-2 px-4 rounded cursor-pointer hover:opacity-90 transition"
          style={{ backgroundColor: theme["--button-bg"], color: theme["--button-text"] }}
        >
          Join Us
        </button>
      </>
    );
  }
  