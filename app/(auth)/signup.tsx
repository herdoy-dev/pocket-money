import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, ScrollView, Platform, ImageBackground } from "react-native";
import { Link, router } from "expo-router";
import ThemeButton from "@/components/ui/ThemeButton";
import { signUp } from "@/lib/authService";

export default function SignupScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      await signUp(email.trim(), password, fullName.trim());
      router.replace("/(home)");
    } catch (error: any) {
      const errorMessage = getAuthErrorMessage(error.code);
      Alert.alert("Sign Up Failed", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("@/assets/images/auth_bg.jpg")}
      className="flex-1"
      resizeMode="cover"
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingTop: 60, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          className="px-6"
        >
          <Text className="text-3xl font-bold text-white mb-2">Create Account</Text>
          <Text className="text-gray-300 mb-8">Sign up to get started</Text>

          <View className="mb-4">
            <Text className="text-white mb-2 font-medium">Full Name</Text>
            <TextInput
              className="border border-white/30 bg-white/10 rounded-lg px-4 py-3 text-white"
              placeholder="Enter your full name"
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={fullName}
              onChangeText={setFullName}
              editable={!isLoading}
            />
          </View>

          <View className="mb-4">
            <Text className="text-white mb-2 font-medium">Email</Text>
            <TextInput
              className="border border-white/30 bg-white/10 rounded-lg px-4 py-3 text-white"
              placeholder="Enter your email"
              placeholderTextColor="rgba(255,255,255,0.5)"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
          </View>

          <View className="mb-6">
            <Text className="text-white mb-2 font-medium">Password</Text>
            <TextInput
              className="border border-white/30 bg-white/10 rounded-lg px-4 py-3 text-white"
              placeholder="Create a password"
              placeholderTextColor="rgba(255,255,255,0.5)"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
          </View>

          <ThemeButton
            title={isLoading ? "Creating Account..." : "Sign Up"}
            className="mb-4"
            onPress={handleSignUp}
            disabled={isLoading}
          />

          <View className="flex-row justify-center mb-6">
            <Text className="text-gray-300">Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity disabled={isLoading}>
                <Text className="text-pink-500 font-semibold">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

function getAuthErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/operation-not-allowed":
      return "Email/password accounts are not enabled.";
    case "auth/weak-password":
      return "Password is too weak. Please use a stronger password.";
    default:
      return "An error occurred. Please try again.";
  }
}
