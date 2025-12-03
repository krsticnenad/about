import breakpoints from "./primitives/breakpoints";

type Breakpoint = keyof typeof breakpoints;

interface IMediaQueryBuilder {
    width: (minWidth: number, maxWidth?: number) => MediaQueryBuilder;
    height: (minHeight: number, maxHeight?: number) => MediaQueryBuilder;
    and: MediaQueryBuilder;
    only: MediaQueryBuilder;
    create: () => string;
}

class MediaQueryBuilder implements IMediaQueryBuilder {
    private conditions: string[] = [];

    constructor() {
        this.conditions = [];
    }

    static screen = {
        width(minWidth: number, maxWidth?: number): MediaQueryBuilder {
            const builder = new MediaQueryBuilder();
            builder.width(minWidth, maxWidth);
            return builder;
        },
        height(minHeight: number, maxHeight?: number): MediaQueryBuilder {
            const builder = new MediaQueryBuilder();
            builder.height(minHeight, maxHeight);
            return builder;
        },
        build(): boolean {
            return true;
        }
    };

    static breakpoints = {
        up(breakpoint: Breakpoint): MediaQueryBuilder {
            const builder = new MediaQueryBuilder();
            builder.conditions.push(`min-width: ${breakpoints[breakpoint]}px`);
            return builder;
        },
        down(breakpoint: Breakpoint): MediaQueryBuilder {
            const builder = new MediaQueryBuilder();
            builder.conditions.push(`max-width: ${breakpoints[breakpoint]}px`);
            return builder;
        },
        between(breakpointMin: Breakpoint, breakpointMax: Breakpoint): MediaQueryBuilder {
            const builder = new MediaQueryBuilder();
            builder.conditions.push(
                `min-width: ${breakpoints[breakpointMin]}px and max-width: ${breakpoints[breakpointMax]}px`
            );
            return builder;
        },
        build(): boolean {
            return true;
        }
    };

    width(minWidth: number, maxWidth?: number): MediaQueryBuilder {
        if (maxWidth !== undefined) {
            this.conditions.push(`width >= ${minWidth} && width <= ${maxWidth}`);
        } else {
            this.conditions.push(`width >= ${minWidth}`);
        }
        return this;
    }

    height(minHeight: number, maxHeight?: number): MediaQueryBuilder {
        if (maxHeight !== undefined) {
            this.conditions.push(`height >= ${minHeight} && height <= ${maxHeight}`);
        } else {
            this.conditions.push(`height >= ${minHeight}`);
        }
        return this;
    }

    and: MediaQueryBuilder = this;
    only: MediaQueryBuilder = this;

    create(): string {
        return this.conditions.join(' && ');
    }
}

const query = MediaQueryBuilder;
export { query, MediaQueryBuilder }