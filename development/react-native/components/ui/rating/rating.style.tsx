import useStyleTokens from '../../../hooks/use-style-tokens';
import createThemedStyle from '../../../style/create-themed-style';
import { useMemo } from 'react';

const useThemedRatingStyles = () => {
    const { tokens, theme } = useStyleTokens();

    const style = useMemo(() => {
        const base = {
            width: 40,
            height: 40,
            // borderRadius: borders[tokens.button['button.shape-button-checkbox'] as keyof Radius],
            borderRadius: 8,
            marginRight: 8,
            justifyContent: 'center',
            alignItems: 'center',
        }

        return createThemedStyle({
            container: {
                flexDirection: 'row',
                alignItems: 'center',
                flexWrap: 'wrap'
            },
            rest: {
                ...base,
                backgroundColor: tokens.button['button.color-button-checkbox-rest'],
            },
            selected: {
                ...base,
                backgroundColor: tokens.button['button.color-button-checkbox-pressed'],
            },
            fontColorRest: {
                color: tokens.text['text.color-text-secondary']
            },
            fontColorSelected: {
                color: tokens.text['text.color-text-on-color']
            }
        });
    }, [tokens, theme]);

    return style;
};

export default useThemedRatingStyles;
