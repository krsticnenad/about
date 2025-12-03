import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import {ThemedView} from '../../layout/view';
import ThemedText from '../../atoms/typography';
import useThemedRatingStyles from './rating.style';
import { RatingProps } from './rating';
import ThemedIcon from '../../../components/atoms/icon';

const Rating: React.FC<RatingProps> = ({ rate = 5, label, onChange }) => {
  const [selectedValue, setSelectedRate] = useState<number>(0);
  const style = useThemedRatingStyles();

  const handleRating = (rate: number) => {
    setSelectedRate(rate);
    if (onChange) onChange(rate);
  }

  return (
    <ThemedView style={{ marginBottom: 12 }}>
      <ThemedView style={{ marginBottom: 8 }}>
        {label && <ThemedText variant='checkbox-label'>{label}</ThemedText>}
      </ThemedView>
      <ThemedView style={style.container}>
        {[...Array(rate)].map((_, index) => {
          const starValue = index + 1;
          const isSelected = starValue <= selectedValue;
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              key={starValue}
              onPress={() => handleRating(starValue)}
            >
              <ThemedView style={isSelected ? style.selected : style.rest}>
                <ThemedIcon
                  name="star-line"
                  size={18}
                  color={isSelected ? style.fontColorSelected.color : style.fontColorRest.color}
                />
              </ThemedView>
            </TouchableOpacity>
          );
        })}
      </ThemedView>
    </ThemedView>
  );
};

export default Rating;
