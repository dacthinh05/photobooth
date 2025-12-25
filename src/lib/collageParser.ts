/**
 * COLLAGE EXPRESSION PARSER
 * Parses math expressions from photobooth JSON layouts
 * e.g., "x*0.5" → 900 (when x=1800)
 */

export interface ParsedSlot {
    x: number;
    y: number;
    w: number;
    h: number;
    rotation: number;
    applyFrame: boolean;
}

/**
 * Safely evaluate math expression with x and y values
 * Whitelist only safe mathematical operations
 */
export function parseExpression(expr: string, x: number, y: number): number {
    // If it's already a number, return it
    if (!isNaN(Number(expr))) {
        return Number(expr);
    }

    // Replace x and y with actual values
    let processed = expr
        .replace(/x/g, x.toString())
        .replace(/y/g, y.toString());

    // Validate: only allow numbers, +, -, *, /, (, ), and decimal points
    const safePattern = /^[\d\s+\-*/().]+$/;
    if (!safePattern.test(processed)) {
        console.warn(`Unsafe expression detected: ${expr}`);
        return 0;
    }

    try {
        // Use Function constructor (safer than eval)
        const result = Function(`'use strict'; return (${processed})`)();
        return Math.round(result);
    } catch (error) {
        console.error(`Failed to parse expression: ${expr}`, error);
        return 0;
    }
}

/**
 * Parse a collage slot with math expressions
 */
export function parseCollageSlot(
    slot: { x: string; y: string; w: string; h: string; rotation: number; applyFrame?: boolean },
    canvasWidth: number,
    canvasHeight: number
): ParsedSlot {
    return {
        x: parseExpression(slot.x, canvasWidth, canvasHeight),
        y: parseExpression(slot.y, canvasWidth, canvasHeight),
        w: parseExpression(slot.w, canvasWidth, canvasHeight),
        h: parseExpression(slot.h, canvasWidth, canvasHeight),
        rotation: slot.rotation,
        applyFrame: slot.applyFrame ?? false,
    };
}

/**
 * Parse entire collage layout
 */
export function parseCollageLayout(
    layout: import('@/data/collageLayouts').CollageLayout
): {
    canvasWidth: number;
    canvasHeight: number;
    backgroundColor: string;
    slots: ParsedSlot[];
} {
    const { canvasWidth, canvasHeight, backgroundColor, slots } = layout;

    return {
        canvasWidth,
        canvasHeight,
        backgroundColor,
        slots: slots.map(slot => parseCollageSlot(slot, canvasWidth, canvasHeight)),
    };
}

/**
 * Test expression parser with examples
 */
export function testExpressionParser(): void {
    const testCases = [
        { expr: 'x*0.5', x: 1800, y: 1200, expected: 900 },
        { expr: 'y/2', x: 1800, y: 1200, expected: 600 },
        { expr: 'x*0.046875', x: 1800, y: 1200, expected: 84 },
        { expr: '0', x: 1800, y: 1200, expected: 0 },
        { expr: 'y*0.2857*1.5', x: 1800, y: 1200, expected: 514 },
    ];

    console.log('Testing Expression Parser:');
    testCases.forEach(({ expr, x, y, expected }) => {
        const result = parseExpression(expr, x, y);
        const pass = Math.abs(result - expected) < 2; // Allow 1px tolerance due to rounding
        console.log(
            `${pass ? '✓' : '✗'} ${expr} with x=${x}, y=${y} → ${result} (expected ${expected})`
        );
    });
}
