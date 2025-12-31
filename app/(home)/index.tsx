import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const USER_POINTS = 12450;
const POINTS_TODAY = 150;
const TASKS_TODAY = 5;

const previewTasks = [
  {
    id: "1",
    name: "Watch Video Ad",
    points: 50,
    icon: "play-circle" as const,
    color: "#16A34A",
  },
  {
    id: "2",
    name: "Full-Screen Ad",
    points: 25,
    icon: "expand" as const,
    color: "#2563EB",
  },
  {
    id: "3",
    name: "View Banner",
    points: 5,
    icon: "image" as const,
    color: "#9333EA",
  },
];

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-6">
          <Text className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.displayName?.split(" ")[0] || "User"}
          </Text>
          <Text className="text-gray-500 mb-6">Start earning today</Text>

          {/* Points Balance Card */}
          <View className="bg-amber-500 rounded-2xl p-6 mb-6">
            <View className="flex-row items-center mb-2">
              <Ionicons name="wallet" size={20} color="rgba(255,255,255,0.8)" />
              <Text className="text-white/80 ml-2 text-sm">Your Points</Text>
            </View>
            <Text className="text-white text-4xl font-bold">
              {USER_POINTS.toLocaleString()}
            </Text>
            <Text className="text-white/70 text-sm mt-1">
              ≈ ${(USER_POINTS / 100).toFixed(2)} USD value
            </Text>
          </View>

          {/* Today's Progress */}
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            Today's Progress
          </Text>
          <View className="flex-row mb-6">
            <View className="flex-1 bg-gray-50 rounded-xl p-4 mr-2">
              <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center mb-2">
                <Ionicons name="checkmark-circle" size={24} color="#16A34A" />
              </View>
              <Text className="text-gray-500 text-sm">Tasks Done</Text>
              <Text className="text-gray-900 text-xl font-bold">
                {TASKS_TODAY}
              </Text>
            </View>
            <View className="flex-1 bg-gray-50 rounded-xl p-4 ml-2">
              <View className="w-10 h-10 bg-amber-100 rounded-full items-center justify-center mb-2">
                <Ionicons name="trending-up" size={24} color="#D97706" />
              </View>
              <Text className="text-gray-500 text-sm">Points Earned</Text>
              <Text className="text-gray-900 text-xl font-bold">
                +{POINTS_TODAY}
              </Text>
            </View>
          </View>

          {/* Quick Actions */}
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </Text>
          <View className="flex-row mb-6">
            <TouchableOpacity
              className="flex-1 bg-blue-50 rounded-xl p-4 mr-2 items-center"
              onPress={() => router.push("/(home)/tasks")}
            >
              <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mb-2">
                <Ionicons name="play-circle" size={28} color="#2563EB" />
              </View>
              <Text className="text-blue-600 font-semibold">Watch Ads</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-green-50 rounded-xl p-4 ml-2 items-center"
              onPress={() => router.push("/(home)/withdraw")}
            >
              <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mb-2">
                <Ionicons name="cash" size={28} color="#16A34A" />
              </View>
              <Text className="text-green-600 font-semibold">Withdraw</Text>
            </TouchableOpacity>
          </View>

          {/* Available Tasks Preview */}
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-gray-900">
              Available Tasks
            </Text>
            <TouchableOpacity onPress={() => router.push("/(home)/tasks")}>
              <Text className="text-blue-500 font-medium">See All</Text>
            </TouchableOpacity>
          </View>

          {previewTasks.map((task) => (
            <TouchableOpacity
              key={task.id}
              className="bg-gray-50 rounded-xl p-4 mb-3 flex-row items-center"
              onPress={() => router.push("/(home)/tasks")}
            >
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{ backgroundColor: `${task.color}20` }}
              >
                <Ionicons name={task.icon} size={20} color={task.color} />
              </View>
              <Text className="flex-1 ml-3 text-gray-900 font-medium">
                {task.name}
              </Text>
              <View className="bg-amber-100 px-3 py-1 rounded-full">
                <Text className="text-amber-600 font-semibold">
                  +{task.points}
                </Text>
              </View>
            </TouchableOpacity>
          ))}

          <View className="h-6" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
