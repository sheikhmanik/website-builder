export default function Form() {
    return (
        <>
            <div className="mb-4 flex items-center justify-center gap-3 w-full">
                <div className="flex-1">
                    <input
                        type="text"
                        id="firstname"
                        placeholder="Firstname *"
                        className="px-4 py-3 mt-1 block w-full focus:border border-[var(--border)] rounded-md shadow-sm outline-none"
                    />
                </div>
                <div className="flex-1">
                    <input
                        type="text"
                        id="firstname"
                        placeholder="Lastname *"
                        className="px-4 py-3 mt-1 block w-full focus:border border-[var(--border)] rounded-md shadow-sm outline-none"
                    />
                </div>
            </div>
            <div className="mb-4 w-full">
                <input
                    type="text"
                    id="email"
                    placeholder="Email *"
                    className="px-4 py-3 mt-1 block w-full focus:border border-[var(--border)] rounded-md shadow-sm outline-none"
                />
            </div>
            <div className="mb-4 w-full">
                <textarea 
                    id="message"
                    rows={4}
                    placeholder="Message *"
                    className="px-4 py-3 mt-1 block w-full min-h-32 max-h-60 focus:border border-[var(--border)] rounded-md shadow-sm outline-none">
                </textarea>
            </div>
            <button className="w-full py-2 px-4 rounded cursor-pointer bg-[var(--button-bg)] text-[var(--button-text)]">Join Us</button>
        </>
    )
}