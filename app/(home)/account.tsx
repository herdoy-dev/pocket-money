import { View, Text, ScrollView, TouchableOpacity, Alert, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "@/lib/authService";

const USER_POINTS = 12450;
const WEEKLY_POINTS = 850;
const TOTAL_TASKS = 127;
const LIFETIME_POINTS = 45200;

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
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-6">
          <Text className="text-2xl font-bold text-gray-900 mb-6">Account</Text>

          {/* Profile Section */}
          <View className="items-center mb-6">
            <Image
              source={require("@/assets/images/avatar.jpg")}
              className="w-24 h-24 rounded-full mb-4"
            />
            <Text className="text-xl font-semibold text-gray-900">
              {user?.displayName || "User"}
            </Text>
            <Text className="text-gray-500">{user?.email}</Text>
          </View>

          {/* Points Statistics */}
          <View className="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-100">
            <View className="flex-row items-center mb-4">
              <Ionicons name="stats-chart" size={20} color="#D97706" />
              <Text className="text-lg font-semibold text-amber-900 ml-2">
                Points Statistics
              </Text>
            </View>

            <View className="flex-row justify-between mb-4">
              <View>
                <Text className="text-gray-500 text-sm">Total Points</Text>
                <Text className="text-xl font-bold text-amber-600">
                  {USER_POINTS.toLocaleString()}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-gray-500 text-sm">This Week</Text>
                <Text className="text-xl font-bold text-green-600">
                  +{WEEKLY_POINTS.toLocaleString()}
                </Text>
              </View>
            </View>

            <View className="flex-row justify-between">
              <View>
                <Text className="text-gray-500 text-sm">Tasks Done</Text>
                <Text className="text-lg font-bold text-gray-900">{TOTAL_TASKS}</Text>
              </View>
              <View className="items-end">
                <Text className="text-gray-500 text-sm">Lifetime Earned</Text>
                <Text className="text-lg font-bold text-gray-900">
                  {LIFETIME_POINTS.toLocaleString()}
                </Text>
              </View>
            </View>
          </View>

          {/* Settings Menu */}
          <View className="bg-gray-50 rounded-xl">
            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-gray-200"
              onPress={() => router.push("/(home)/edit-profile")}
            >
              <Ionicons name="person-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Edit Profile</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-gray-200"
              onPress={() => router.push("/(home)/transaction-history")}
            >
              <Ionicons name="time-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Transaction History</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-gray-200"
              onPress={() => router.push("/(home)/referral-program")}
            >
              <Ionicons name="people-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Referral Program</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-gray-200"
              onPress={() => router.push("/(home)/notifications")}
            >
              <Ionicons name="notifications-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Notifications</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-gray-200"
              onPress={() => router.push("/(home)/privacy-security")}
            >
              <Ionicons name="shield-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Privacy & Security</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4"
              onPress={() => router.push("/(home)/help-support")}
            >
              <Ionicons name="help-circle-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Help & Support</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Sign Out */}
          <TouchableOpacity
            className="mt-6 mb-6 border border-red-500 rounded-lg py-4"
            onPress={handleSignOut}
          >
            <Text className="text-red-500 text-center font-semibold">
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
