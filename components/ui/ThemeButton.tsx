import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native";

interface ThemeButtonProps extends TouchableOpacityProps {
  title: string;
}

export default function ThemeButton({ title, className, disabled, ...props }: ThemeButtonProps) {
  return (
    <TouchableOpacity
      className={`bg-blue-500 rounded-lg py-4 ${disabled ? "opacity-50" : ""} ${className || ""}`}
      disabled={disabled}
      {...props}
    >
      <Text className="text-white text-center font-semibold text-lg">
        {title}
      </Text>
    </TouchableOpacity>
  );
}
