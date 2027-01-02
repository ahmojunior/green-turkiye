import { useEffect, useRef, useState, type RefObject } from 'react';
import type { MikeyPose } from '../utils/mikey3d';
import { Mikey, type MikeyMood } from './Mikey';

// A canvas with the 3D Mikey on it. three.js is loaded the first time he is
// needed, so it stays out of the menu's download. `pose` is a ref: the mouth
// changes many times a second and must not re-render React. Where WebGL (or the
// download) fails, the flat drawing stands in.
interface Mikey3DProps {
    pose: RefObject<MikeyPose>;
    fallbackMood: MikeyMood;
    className?: string;
}

export function Mikey3D({ pose, fallbackMood, className = '' }: Mikey3DProps) {
    const hostRef = useRef<HTMLDivElement>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;
        // A new canvas each time: a released WebGL context cannot be reused.
        const canvas = document.createElement('canvas');
        canvas.className = 'block w-full h-full';
        host.append(canvas);
        let unmount: (() => void) | undefined;
        let gone = false;
        import('../utils/mikey3d')
            .then(({ mountMikey }) => { if (!gone) unmount = mountMikey(canvas, () => pose.current); })
            .catch(() => {
                if (gone) return;
                canvas.remove(); // makes room for the drawing
                setFailed(true);
            });
        return () => {
            gone = true;
            unmount?.();
            canvas.remove();
        };
    }, [pose]);

    return (
        <div ref={hostRef} className={className} aria-hidden="true">
            {failed && <Mikey mood={fallbackMood} className="w-full h-full" />}
        </div>
    );
}
