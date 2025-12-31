import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { updateProfile } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import ThemeButton from "@/components/ui/ThemeButton";

export default function EditProfileScreen() {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!displayName.trim()) {
      Alert.alert("Error", "Please enter your name");
      return;
    }

    setIsLoading(true);
    try {
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: displayName.trim(),
        });
        Alert.alert("Success", "Profile updated successfully", [
          { text: "OK", onPress: () => router.back() },
        ]);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to update profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6">
        {/* Header */}
        <View className="flex-row items-center py-4">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center"
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </TouchableOpacity>
          <Text className="flex-1 text-xl font-bold text-gray-900 ml-2">
            Edit Profile
          </Text>
        </View>

        {/* Profile Avatar */}
        <View className="items-center my-6">
          <Image
            source={require("@/assets/images/avatar.jpg")}
            className="w-24 h-24 rounded-full"
          />
        </View>

        {/* Display Name Input */}
        <View className="mb-4">
          <Text className="text-gray-700 mb-2 font-medium">Display Name</Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 py-4 text-gray-900"
            placeholder="Enter your name"
            placeholderTextColor="#9CA3AF"
            value={displayName}
            onChangeText={setDisplayName}
            editable={!isLoading}
          />
        </View>

        {/* Email (Read-only) */}
        <View className="mb-6">
          <Text className="text-gray-700 mb-2 font-medium">Email</Text>
          <View className="border border-gray-200 rounded-xl px-4 py-4 bg-gray-50">
            <Text className="text-gray-500">{user?.email}</Text>
          </View>
          <Text className="text-gray-400 text-sm mt-1">
            Email cannot be changed
          </Text>
        </View>

        {/* Save Button */}
        <ThemeButton
          title={isLoading ? "Saving..." : "Save Changes"}
          onPress={handleSave}
          disabled={isLoading || !displayName.trim()}
        />
      </View>
    </SafeAreaView>
  );
}
