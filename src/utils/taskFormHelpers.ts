export const isValidHex = (hex: string): boolean => {
    const exp = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
    return exp.test(hex.trim());
};

export const getHexError = (value: string, message: string): string | undefined => {
    const trimmed = value.trim();

    if (!trimmed) return undefined;
    
    return isValidHex(trimmed) ? undefined : message;
};