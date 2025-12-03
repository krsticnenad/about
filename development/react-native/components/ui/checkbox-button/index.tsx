import React, { FC, useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { CheckboxButtonGroupProps } from './checkbox-button';
import ThemedText from '../../atoms/typography';
import useThemedCheckboxButtonStyles from './check-button.style';
import {ThemedView} from '../../layout/view';


const CheckboxButtonGroup: FC<CheckboxButtonGroupProps> = ({
  label,
  options,
  multipleSelect,
  preselected,
  toggleAll,
  required,
  onChange,
  value = [],
  error,
}) => {

  const style = useThemedCheckboxButtonStyles();
  const [selectedValues, setSelectedValues] = useState<string[]>(value);
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [hasChanged, setHasChanged] = useState<boolean>(false);

  useEffect(() => {
    if (options?.length > 0) {
      const defaultValue = preselected === true ? options[0].value : preselected;

      if (typeof defaultValue === 'string' && options.some(option => option.value === defaultValue)) {
        setSelectedValues([defaultValue]);
      }
    }
  }, []);

  const toggleSelection = (value: string) => {
    let newSelectedValues = [...selectedValues];

    if (value === 'all') {
      newSelectedValues = newSelectedValues.length === options.length ? [] : options.map(option => option.value);
    } else {
      const isSelected = newSelectedValues.includes(value);

      if (multipleSelect) {
        if (isSelected) {
          if (required && newSelectedValues.length === 1) return;
          newSelectedValues = newSelectedValues.filter(val => val !== value);
        } else {
          newSelectedValues.push(value);
        }
      } else {
        newSelectedValues = (newSelectedValues.length === 1 && newSelectedValues[0] === value && !required) ? [] : [value];
      }
    }

    setSelectedValues(newSelectedValues);
    setIsAllSelected(newSelectedValues.length === options.length);
    setHasChanged(true);

    if (onChange) onChange(newSelectedValues);
  };



  return (
    <ThemedView style={{ marginBottom: 12 }}>
      <ThemedView style={style.headerWrapper}>
        {label && <ThemedText variant='checkbox-label'>{label}</ThemedText>}
        {
          toggleAll &&

          (<TouchableOpacity
            activeOpacity={0.8}
            onPress={() => toggleSelection('all')}
            style={style.ghost} >
            <ThemedText color={style.fontColorRest.color} variant='checkbox'>{isAllSelected ? 'Deselect' : 'Select'} All</ThemedText>
          </TouchableOpacity>)
        }
      </ThemedView>
      <ThemedView style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
      }}>
        {options?.map((option) => (
          <TouchableOpacity
            activeOpacity={0.8}
            key={option.value}
            onPress={() => toggleSelection(option.value)}
            style={selectedValues.includes(option.value) ? style.selected : style.rest}
          >
            <ThemedText
              color={selectedValues.includes(option.value) ? style.fontColorSelected.color : style.fontColorRest.color}
              variant='checkbox'
            >
              {option.label}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedView>
      {error && <ThemedText variant='input-error'>{error}</ThemedText>}
    </ThemedView>
  );
};

export default CheckboxButtonGroup;
