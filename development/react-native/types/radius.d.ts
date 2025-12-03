export type RadiusValue = string;
export type RadiusKeys = "none" | "round" | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type Radius = {
    [key in RadiusKeys]: RadiusValue;
};