import { PressableProps, StyleProp } from 'react-native';
import { IconFamily } from '../../atoms/icon/icon';
import { MarginProp } from '../../types/margin';
import { RelativePathString, AbsolutePathString } from 'expo-router';

export type IconButtonVariants =
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'ghost';

export type IconButtonSize =
    | 'xs'
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'
    | 'xxl';

export interface IconButtonProps extends PressableProps {
    variant?: IconButtonVariants;
    size?: IconButtonSize
    name?: string;
    family?: IconFamily;
    href?: RelativePathString | AbsolutePathString;
    margin?: MarginProp;
}
