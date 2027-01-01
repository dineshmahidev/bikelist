import { useEffect, useRef, useState } from 'react';
import { DEFAULT_PLATE_REGION, normalizeRegion } from '../../lib/plateBlur.js';
import { CloseIcon } from '../bike/icons.jsx';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function PlateBlurModal({
    open,
    imageUrl,
    initialRegions,
    stepLabel = '',
    confirmLabel = 'Apply blur',
    onApply,
    onClose,
}) {
    const [regions, setRegions] = useState([]);
    const [untouchedDefault, setUntouchedDefault] = useState(false);
    const [draft, setDraft] = useState(null);
    const stageRef = useRef(null);
    const dragRef = useRef(null);

    useEffect(() => {
        if (!open) return;

        const base = initialRegions?.length ? initialRegions.map(normalizeRegion) : [DEFAULT_PLATE_REGION];
        setRegions(base);
        setUntouchedDefault(!initialRegions || initialRegions.length === 0 || (
            base.length === 1
            && Math.abs(base[0].x - DEFAULT_PLATE_REGION.x) < 0.001
            && Math.abs(base[0].y - DEFAULT_PLATE_REGION.y) < 0.001
            && Math.abs(base[0].w - DEFAULT_PLATE_REGION.w) < 0.001
            && Math.abs(base[0].h - DEFAULT_PLATE_REGION.h) < 0.001
        ));
        setDraft(null);
        dragRef.current = null;
    }, [open, imageUrl, initialRegions]);

    if (!open || !imageUrl) return null;

    const pointInStage = (event) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };

        return {
            x: clamp((event.clientX - rect.left) / rect.width, 0, 1),
            y: clamp((event.clientY - rect.top) / rect.height, 0, 1),
        };
    };

    const startDraw = (event) => {
        if (event.button !== undefined && event.button !== 0) return;

        const pt = pointInStage(event);
        event.currentTarget.setPointerCapture?.(event.pointerId);
        dragRef.current = { mode: 'draw', startX: pt.x, startY: pt.y };
        setDraft({ x: pt.x, y: pt.y, w: 0, h: 0 });
    };

    const startMove = (index, event) => {
        event.stopPropagation();
        if (event.button !== undefined && event.button !== 0) return;

        const pt = pointInStage(event);
        stageRef.current?.setPointerCapture?.(event.pointerId);
        dragRef.current = {
            mode: 'move',
            index,
            startX: pt.x,
            startY: pt.y,
            origin: regions[index],
        };
        setUntouchedDefault(false);
    };

    const startResize = (index, event) => {
        event.stopPropagation();
        if (event.button !== undefined && event.button !== 0) return;

        const pt = pointInStage(event);
        stageRef.current?.setPointerCapture?.(event.pointerId);
        dragRef.current = {
            mode: 'resize',
            index,
            startX: pt.x,
            startY: pt.y,
            origin: regions[index],
        };
        setUntouchedDefault(false);
    };

    const onPointerMove = (event) => {
        const drag = dragRef.current;
        if (!drag) return;

        const pt = pointInStage(event);

        if (drag.mode === 'draw') {
            const x = Math.min(drag.startX, pt.x);
            const y = Math.min(drag.startY, pt.y);
            const w = Math.abs(pt.x - drag.startX);
            const h = Math.abs(pt.y - drag.startY);
            setDraft({ x, y, w, h });
            return;
        }

        if (drag.mode === 'move') {
            const dx = pt.x - drag.startX;
            const dy = pt.y - drag.startY;
            const nextX = clamp(drag.origin.x + dx, 0, 1 - drag.origin.w);
            const nextY = clamp(drag.origin.y + dy, 0, 1 - drag.origin.h);

            setRegions((prev) =>
                prev.map((item, idx) => (idx === drag.index ? { ...item, x: nextX, y: nextY } : item)),
            );
            return;
        }

        if (drag.mode === 'resize') {
            const nextW = clamp(drag.origin.w + (pt.x - drag.startX), 0.03, 1 - drag.origin.x);
            const nextH = clamp(drag.origin.h + (pt.y - drag.startY), 0.03, 1 - drag.origin.y);

            setRegions((prev) =>
                prev.map((item, idx) => (idx === drag.index ? { ...item, w: nextW, h: nextH } : item)),
            );
        }
    };

    const endPointer = () => {
        const drag = dragRef.current;
        if (!drag) return;

        dragRef.current = null;

        if (drag.mode === 'draw' && draft) {
            if (draft.w >= 0.025 && draft.h >= 0.025) {
                const nextRegion = normalizeRegion(draft);
                setRegions((prev) => (untouchedDefault ? [nextRegion] : [...prev, nextRegion]));
                setUntouchedDefault(false);
            }
            setDraft(null);
        }
    };

    const removeRegion = (index, event) => {
        event.stopPropagation();
        setRegions((prev) => prev.filter((_, idx) => idx !== index));
        setUntouchedDefault(false);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Blur number plate"
            onClick={onClose}
        >
            <div
                className="modal-in flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#fffdf5] shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-3 border-b border-black/10 bg-white px-4 py-3 sm:px-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-sm font-extrabold text-[#1a1a1a] sm:text-base">
                                Blur number plate
                            </h3>
                            {stepLabel && (
                                <span className="rounded-full bg-[#fff7e0] px-2 py-0.5 text-[11px] font-bold text-[#a16207]">
                                    {stepLabel}
                                </span>
                            )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#71717a] sm:text-xs">
                            Drag across the number plate to draw a blur box, or drag the yellow box to move &amp; resize it.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/10 text-[#52525b] transition hover:bg-black/5 hover:text-[#1a1a1a]"
                    >
                        <CloseIcon className="h-4 w-4" />
                    </button>
                </div>

                <div className="flex flex-1 items-center justify-center overflow-auto bg-[#18181b] p-3 sm:p-5">
                    <div
                        ref={stageRef}
                        onPointerDown={startDraw}
                        onPointerMove={onPointerMove}
                        onPointerUp={endPointer}
                        onPointerCancel={endPointer}
                        className="relative inline-block cursor-crosshair select-none overflow-hidden rounded-lg touch-none"
                    >
                        <img
                            src={imageUrl}
                            alt="Adjust number plate blur"
                            draggable={false}
                            className="pointer-events-none block max-h-[58vh] w-auto max-w-full select-none"
                        />

                        {regions.map((region, index) => (
                            <div
                                key={index}
                                onPointerDown={(event) => startMove(index, event)}
                                style={{
                                    left: `${region.x * 100}%`,
                                    top: `${region.y * 100}%`,
                                    width: `${region.w * 100}%`,
                                    height: `${region.h * 100}%`,
                                }}
                                className="absolute cursor-move rounded border-2 border-[#ffc400] bg-white/15 shadow-[0_0_0_1px_rgba(0,0,0,0.5)] backdrop-blur-md"
                            >
                                <button
                                    type="button"
                                    onPointerDown={(event) => event.stopPropagation()}
                                    onClick={(event) => removeRegion(index, event)}
                                    aria-label="Remove blur box"
                                    className="absolute -right-2.5 -top-2.5 grid h-5 w-5 place-items-center rounded-full bg-[#1a1a1a] text-white shadow ring-1 ring-white/80 hover:bg-[#b91c1c]"
                                >
                                    <CloseIcon className="h-3 w-3" />
                                </button>
                                <span
                                    onPointerDown={(event) => startResize(index, event)}
                                    title="Drag to resize"
                                    className="absolute -bottom-2 -right-2 h-4 w-4 cursor-nwse-resize rounded-full border-2 border-[#1a1a1a] bg-[#ffc400] shadow"
                                />
                            </div>
                        ))}

                        {draft && draft.w > 0.005 && draft.h > 0.005 && (
                            <div
                                style={{
                                    left: `${draft.x * 100}%`,
                                    top: `${draft.y * 100}%`,
                                    width: `${draft.w * 100}%`,
                                    height: `${draft.h * 100}%`,
                                }}
                                className="pointer-events-none absolute rounded border-2 border-dashed border-[#ffc400] bg-white/20 backdrop-blur-md"
                            />
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 bg-white px-4 py-3 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setRegions([]);
                                setUntouchedDefault(false);
                            }}
                            className="rounded-lg border border-black/15 px-3 py-1.5 text-xs font-semibold text-[#52525b] transition hover:border-black/30 hover:text-[#1a1a1a]"
                        >
                            No plate / Clear
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setRegions([DEFAULT_PLATE_REGION]);
                                setUntouchedDefault(true);
                            }}
                            className="rounded-lg border border-black/15 px-3 py-1.5 text-xs font-semibold text-[#52525b] transition hover:border-black/30 hover:text-[#1a1a1a]"
                        >
                            Reset box
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-black/15 px-3.5 py-2 text-xs font-semibold text-[#1a1a1a] transition hover:border-black/30"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={() => onApply(regions)}
                            className="rounded-lg bg-[#ffc400] px-4 py-2 text-xs font-bold text-[#1a1a1a] transition hover:bg-[#eab000]"
                        >
                            {confirmLabel}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
