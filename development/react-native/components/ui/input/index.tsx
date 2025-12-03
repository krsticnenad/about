import React, { forwardRef, useState } from "react";
import { TextInput, TouchableOpacity } from "react-native";
import useStyleTokens from "../../../hooks/use-style-tokens";
import { ThemedView } from "../../layout/view";
import ThemedText from "../../atoms/typography";
import useThemedInputStyles from "./input.style";
import { ThemedInputProps } from "./input.d";
import ThemedIcon from "../../../components/atoms/icon";

const ThemedInput = forwardRef<TextInput, ThemedInputProps>(
  (
    {
      label,
      placeholder,
      secureTextEntry,
      keyboardType,
      inputMode,
      flex,
      autoComplete = "off",
      lastChild = false,
      onChangeText,
      autoCapitalize = "sentences",
      errorMessage,
      hasError,
      ...rest
    },
    ref
  ) => {
    const { tokens } = useStyleTokens();
    const style = useThemedInputStyles(lastChild, hasError);

    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(true);

    const handleOnEndEditing = () => setIsFocused(false);
    const handleFocus = () => setIsFocused(true);
    const togglePasswordVisibility = () =>
      setShowPassword((prevState) => !prevState);

    return (
      <ThemedView style={{ flex: flex, position: "relative" }}>
        {label && <ThemedText variant="input-label">{label}</ThemedText>}
        <ThemedView>
          <TextInput
            ref={ref}
            style={isFocused ? style.focused : style.rest}
            onFocus={handleFocus}
            onEndEditing={handleOnEndEditing}
            placeholder={placeholder || "Enter value"}
            placeholderTextColor={tokens.input["input.color-input-placeholder"]}
            keyboardType={keyboardType || "default"}
            secureTextEntry={secureTextEntry && showPassword}
            autoComplete={autoComplete}
            inputMode={inputMode}
            onChangeText={onChangeText}
            autoCapitalize={autoCapitalize}
            {...rest}
          />
          {secureTextEntry && (
            <ThemedView style={{ position: "absolute", right: 24, top: 14 }}>
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={style.iconContainer}
              >
                <ThemedIcon
                  name={showPassword ? "eye-off-line" : "eye-line"}
                  size={24}
                  color={tokens.icon["icon.color-icon-secondary"]}
                />
              </TouchableOpacity>
            </ThemedView>
          )}
        </ThemedView>

        {errorMessage ? (
          <ThemedText variant="input-error">{errorMessage}</ThemedText>
        ) : null}
      </ThemedView>
    );
  }
);

export default ThemedInput;
