// Storage can throw (private mode, blocked site data). Reading then finds nothing
// and writing does nothing, so the game still runs for this session.
export const readStored = (key: string): string | null => {
    try { return localStorage.getItem(key); } catch { return null; }
};

export const writeStored = (key: string, value: string | null) => {
    try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
    } catch { /* not persisted */ }
};
