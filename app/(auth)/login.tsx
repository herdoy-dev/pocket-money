import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, ScrollView, Platform, ImageBackground } from "react-native";
import { Link, router } from "expo-router";
import ThemeButton from "@/components/ui/ThemeButton";
import { signIn } from "@/lib/authService";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      await signIn(email.trim(), password);
      router.replace("/(home)");
    } catch (error: any) {
      const errorMessage = getAuthErrorMessage(error.code);
      Alert.alert("Sign In Failed", errorMessage);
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
          contentContainerStyle={{ flexGrow: 1, paddingTop: 80, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          className="px-6"
        >
          <Text className="text-3xl font-bold text-white mb-2">Welcome Back</Text>
          <Text className="text-gray-300 mb-8">Sign in to continue</Text>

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
              placeholder="Enter your password"
              placeholderTextColor="rgba(255,255,255,0.5)"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
          </View>

          <ThemeButton
            title={isLoading ? "Signing In..." : "Sign In"}
            className="mb-4"
            onPress={handleSignIn}
            disabled={isLoading}
          />

          <View className="flex-row justify-center mb-6">
            <Text className="text-gray-300">Don't have an account? </Text>
            <Link href="/(auth)/signup" asChild>
              <TouchableOpacity disabled={isLoading}>
                <Text className="text-pink-500 font-semibold">Sign Up</Text>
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
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/invalid-credential":
      return "Invalid email or password.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please try again later.";
    default:
      return "An error occurred. Please try again.";
  }
}
