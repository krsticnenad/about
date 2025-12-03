interface CheckboxButtonGroupOption {
    value: string;
    label: string;
}

export interface BaseCheckboxButtonGroupProps {
    label?: string;
    options: CheckboxButtonGroupOption[];
    preselected?: boolean | string;
    required?: boolean;
    onChange?: (selectedValues: string[]) => void;
    value?: any;
    error?: string;
}

export interface MultiSelectCheckboxButtonGroupProps extends BaseCheckboxButtonGroupProps {
    multipleSelect?: true;
    toggleAll?: boolean;
}

export interface SingleSelectCheckboxButtonGroupProps extends BaseCheckboxButtonGroupProps {
    multipleSelect?: false;
    toggleAll?: never;
}

export type CheckboxButtonGroupProps = MultiSelectCheckboxButtonGroupProps | SingleSelectCheckboxButtonGroupProps;
