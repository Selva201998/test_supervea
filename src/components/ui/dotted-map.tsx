import { type SVGProps, useMemo } from "react";
import { createMap } from "svg-dotted-map";

import { cn } from "@/lib/utils";

interface Marker {
    lat: number;
    lng: number;
    size?: number;
}

export interface DottedMapProps extends SVGProps<SVGSVGElement> {
    dotColor?: string;
    dotRadius?: number;
    height?: number;
    mapSamples?: number;
    markerColor?: string;
    markers?: Marker[];
    stagger?: boolean;
    width?: number;
}

export function DottedMap({
    width = 150,
    height = 75,
    mapSamples = 5000,
    markers = [],
    markerColor = "#FF6900",
    dotRadius = 0.2,
    stagger = true,
    className,
    style,
}: DottedMapProps) {
    const { points, addMarkers } = createMap({
        width,
        height,
        mapSamples,
    });

    const processedMarkers = addMarkers(markers);

    // Compute stagger helpers in a single, simple pass
    // biome-ignore lint/complexity/noExcessiveCognitiveComplexity: complexity cannot be reduced
    const { xStep, yToRowIndex } = useMemo(() => {
        const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x);
        const rowMap = new Map<number, number>();
        let step = 0;
        let prevY = Number.NaN;
        let prevXInRow = Number.NaN;

        for (const p of sorted) {
            if (p.y !== prevY) {
                // new row
                prevY = p.y;
                prevXInRow = Number.NaN;
                if (!rowMap.has(p.y)) {
                    rowMap.set(p.y, rowMap.size);
                }
            }
            if (!Number.isNaN(prevXInRow)) {
                const delta = p.x - prevXInRow;
                if (delta > 0) {
                    step = step === 0 ? delta : Math.min(step, delta);
                }
            }
            prevXInRow = p.x;
        }
        if (!step) {
            step = 1;
        }

        return { xStep: step, yToRowIndex: rowMap };
    }, [points]);

    return (
        <svg
            className={cn("text-gray-500 dark:text-gray-500", className)}
            style={{ width: "100%", height: "100%", ...style }}
            viewBox={`0 0 ${width} ${height}`}
        >
            <title>SVG Dotted Map</title>
            {points.map((point, index) => {
                const rowIndex = yToRowIndex.get(point.y) ?? 0;
                const offsetX = stagger && rowIndex % 2 === 1 ? xStep / 2 : 0;
                return (
                    <circle
                        cx={point.x + offsetX}
                        cy={point.y}
                        fill="gray"
                        key={`${point.x}-${point.y}-${index}`}
                        r={dotRadius}
                    />
                );
            })}
            {processedMarkers.map((marker, index) => {
                const rowIndex = yToRowIndex.get(marker.y) ?? 0;
                const offsetX = stagger && rowIndex % 2 === 1 ? xStep / 2 : 0;
                return (
                    <circle
                        cx={marker.x + offsetX}
                        cy={marker.y}
                        fill={markerColor}
                        key={`${marker.x}-${marker.y}-${index}`}
                        r={marker.size ?? dotRadius}
                    />
                );
            })}
        </svg>
    );
}
