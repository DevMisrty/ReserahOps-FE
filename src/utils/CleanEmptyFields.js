export const cleanFormData = (obj, removeEmptyObjects = false) => {
    if (obj === null || obj === undefined) {
        return undefined;
    }

    // If it's an array, clean each element
    if (Array.isArray(obj)) {
        const cleaned = obj
            .map(item => cleanFormData(item, removeEmptyObjects))
            .filter(item => item !== undefined);

        return cleaned.length === 0 && removeEmptyObjects ? undefined : cleaned;
    }

    // If it's an object, clean each property
    if (typeof obj === 'object') {
        const cleaned = {};

        for (const [key, value] of Object.entries(obj)) {
            // Skip empty strings, null, undefined
            if (value === '' || value === null || value === undefined) {
                continue;
            }

            // Recursively clean nested objects
            const cleanedValue = cleanFormData(value, removeEmptyObjects);

            // Only add if not undefined
            if (cleanedValue !== undefined) {
                // Skip empty objects/arrays if flag is set
                if (removeEmptyObjects &&
                    typeof cleanedValue === 'object' &&
                    Object.keys(cleanedValue).length === 0) {
                    continue;
                }
                cleaned[key] = cleanedValue;
            }
        }

        return cleaned;
    }

    // Return primitive values as-is
    return obj;
};

/**
 * Alternative: Remove only empty strings (keeps null/undefined)
 */
export const removeEmptyStrings = (obj) => {
    if (obj === null || obj === undefined) {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(item => removeEmptyStrings(item));
    }

    if (typeof obj === 'object') {
        const cleaned = {};
        for (const [key, value] of Object.entries(obj)) {
            if (value === '') {
                continue; // Skip empty strings
            }
            cleaned[key] = removeEmptyStrings(value);
        }
        return cleaned;
    }

    return obj;
};