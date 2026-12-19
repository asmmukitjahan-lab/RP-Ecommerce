'use client';
import { useEffect, useState } from 'react';
export default function useAsync(fn, deps = []) {
    const [s, set] = useState({ data: null, loading: true, error: null });
    useEffect(() => { let ok = true; set(x => ({ ...x, loading: true })); fn().then(d => ok && set({ data: d, loading: false, error: null })).catch(e => ok && set({ data: null, loading: false, error: e.message })); return () => { ok = false } }, deps); return s
}
