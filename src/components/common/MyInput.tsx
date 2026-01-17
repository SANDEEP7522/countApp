import {
  StyleSheet,
  Text,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { TextInput } from 'react-native-gesture-handler';
import { spacing, typography } from '../../thems/typography';
import { colors } from '../../thems/colors';
// import { Icon } from 'react-native-vector-icons/Icon';

import Icon from 'react-native-vector-icons/MaterialIcons';

// Custom props interface for a reusable Input component
// Extends React Native's TextInputProps to inherit all default TextInput properties
interface InputProps extends TextInputProps {
  label?: string; // Optional label text shown above or alongside the input field
  error?: string; // Optional error message displayed below the input field
  leftIcon?: string; // Optional left icon name (used for displaying an icon inside the input)
  rightIcon?: string; // Optional right icon name (commonly used for actions like show/hide password)
  onRightIconPress?: () => void; // Callback function triggered when the right icon is pressed
}

const MyInput: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  style,
  ...props
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.leble}>{label}</Text>}
      <View style={[styles.inputContainer, error && styles.inputError]}>
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={20}
            color={colors.gray[400]}
            style={{ marginLeft: spacing.md }}
          />
        )}
        <TextInput
          style={[styles.input, leftIcon && { paddingLeft: spacing.xs }]}
          placeholderTextColor={colors.gray[500]}
          {...props}
        />
        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            style={{ padding: spacing.md }}
          >
            <Icon name={rightIcon} size={20} color={colors.gray[400]} />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default MyInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  leble: {
    ...typography.caption,
    color: colors.text.primary,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: colors.white,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    height: 48,
  },
  inputError: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    height: 48,
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    marginTop: spacing.xs,
  },
});
