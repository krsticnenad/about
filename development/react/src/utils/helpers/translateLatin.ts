import i18next from 'i18next';
import { latinToCyrillic } from './convertLatinToCyrl';

/**
 * Converts the backend text to Cyrillic if the selected language is Serbian with Cyrillic script.
 * 
 * @param text - The input text from the backend that may need to be converted.
 * @returns The converted text in Cyrillic if the Cyrillic script is selected, otherwise returns the original text.
 */
export function translateLatin(text: string): string | undefined {
    if (!text) return;
    const language = i18next.language;

    if (language === 'sr-Cyrl') {
        return latinToCyrillic(text);
    }

    return text;
}