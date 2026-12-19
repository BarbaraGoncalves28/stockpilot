import { ComponentProps, useState } from "react";
import { Pressable, Text, TextInput, TextInputProps, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme/colors";
import { styles } from "./profile.styles";

type ProfileFieldProps = Omit<TextInputProps, "style"> & {
  label: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  password?: boolean;
  error?: string;
};

export function ProfileField({
  label,
  icon,
  password = false,
  error,
  onFocus,
  onBlur,
  ...inputProps
}: ProfileFieldProps) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <View
        style={[
          styles.field,
          focused && styles.fieldFocused,
          !!error && styles.fieldError,
        ]}
      >
        <Ionicons
          name={icon}
          size={19}
          color={
            error
              ? colors.neon.red
              : focused
                ? colors.neon.green
                : colors.text.secondary
          }
        />

        <TextInput
          {...inputProps}
          style={styles.input}
          placeholderTextColor={colors.text.muted}
          secureTextEntry={password && !visible}
          autoCorrect={false}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
        />

        {password ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? "Ocultar senha" : "Mostrar senha"}
            hitSlop={10}
            onPress={() => setVisible((current) => !current)}
          >
            <Ionicons
              name={visible ? "eye-off-outline" : "eye-outline"}
              size={19}
              color={colors.text.secondary}
            />
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={styles.fieldErrorText}>{error}</Text> : null}
    </View>
  );
}
