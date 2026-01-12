import React, { useState } from 'react';
import {
  TextInput as RNTextInput,
  View,
  Text,
  TextInputProps as RNTextInputProps,
  Animated,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: any;
  variant?: 'outlined' | 'filled' | 'underlined';
}

export const TextInput = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  variant = 'outlined',
  onFocus,
  onBlur,
  value,
  ...props
}: TextInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

  const handleFocus = (e: any) => {
    setIsFocused(true);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    if (!value) {
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
    onBlur?.(e);
  };

  const labelStyle = {
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [18, -8],
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
  };

  return (
    <View style={[containerStyle]}>
      <View style={styles.container}>
        {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}

        <View style={styles.inputWrapper}>
          <RNTextInput
            style={[
              styles.input,
              leftIcon && styles.inputWithLeftIcon,
              rightIcon && styles.inputWithRightIcon,
            ]}
            onFocus={handleFocus}
            onBlur={handleBlur}
            value={value}
            placeholderTextColor="#999"
            {...props}
          />
        </View>

        {rightIcon && (
          <View style={styles.rightIconContainer}>{rightIcon}</View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
  },
  outlinedContainer: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
  },
  filledContainer: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 16,
  },
  underlinedContainer: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
  },
  focusedOutlined: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },
  focusedFilled: {
    borderBottomColor: theme.colors.primary,
    borderBottomWidth: 2,
    backgroundColor: '#f0f0f5',
  },
  focusedUnderlined: {
    borderBottomColor: theme.colors.primary,
    borderBottomWidth: 2,
  },
  errorOutlined: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },
  errorFilled: {
    borderBottomColor: theme.colors.error,
    borderBottomWidth: 2,
  },
  errorUnderlined: {
    borderBottomColor: theme.colors.error,
    borderBottomWidth: 2,
  },
  inputWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
    left: 0,
    color: theme.colors.textSecondary,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 4,
    fontWeight: '500',
  },
  focusedLabel: {
    color: theme.colors.primary,
  },
  errorLabel: {
    color: theme.colors.error,
  },
  input: {
    fontSize: 16,
    color: theme.colors.text,
    paddingVertical: 12,
    paddingHorizontal: 0,
  },
  inputWithLeftIcon: {
    paddingLeft: 8,
  },
  inputWithRightIcon: {
    paddingRight: 8,
  },
  leftIconContainer: {
    marginRight: 8,
  },
  rightIconContainer: {
    marginLeft: 8,
  },
  helperText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 4,
    marginLeft: 16,
  },
  errorText: {
    color: theme.colors.error,
  },
}));
