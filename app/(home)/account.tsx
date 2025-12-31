import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "@/lib/authService";

export default function AccountScreen() {
  const { user } = useAuth();

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut();
            router.replace("/(auth)/login");
          } catch (error) {
            Alert.alert("Error", "Failed to sign out. Please try again.");
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 pt-6">
        <Text className="text-2xl font-bold text-gray-900 mb-6">Account</Text>

        <View className="items-center mb-8">
          <View className="w-24 h-24 bg-gray-200 rounded-full items-center justify-center mb-4">
            <Ionicons name="person" size={48} color="#9CA3AF" />
          </View>
          <Text className="text-xl font-semibold text-gray-900">
            {user?.displayName || "User"}
          </Text>
          <Text className="text-gray-500">{user?.email}</Text>
        </View>

        <View className="bg-gray-50 rounded-xl">
          <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-200">
            <Ionicons name="person-outline" size={24} color="#374151" />
            <Text className="flex-1 ml-4 text-gray-900">Edit Profile</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-200">
            <Ionicons name="notifications-outline" size={24} color="#374151" />
            <Text className="flex-1 ml-4 text-gray-900">Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-200">
            <Ionicons name="shield-outline" size={24} color="#374151" />
            <Text className="flex-1 ml-4 text-gray-900">Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-4">
            <Ionicons name="help-circle-outline" size={24} color="#374151" />
            <Text className="flex-1 ml-4 text-gray-900">Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className="mt-8 border border-red-500 rounded-lg py-4"
          onPress={handleSignOut}
        >
          <Text className="text-red-500 text-center font-semibold">
            Sign Out
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
