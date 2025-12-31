import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

interface Task {
  id: string;
  name: string;
  description: string;
  points: number;
  icon: keyof typeof Ionicons.glyphMap;
}

const rewardedVideoTasks: Task[] = [
  { id: "1", name: "Watch Video Ad", description: "Watch a 30-second video", points: 50, icon: "play-circle" },
  { id: "2", name: "Premium Video", description: "Watch a premium sponsor video", points: 75, icon: "videocam" },
  { id: "3", name: "Survey Video", description: "Watch and answer questions", points: 40, icon: "chatbubbles" },
];

const interstitialTasks: Task[] = [
  { id: "4", name: "Full-Screen Ad", description: "View an interstitial ad", points: 25, icon: "expand" },
  { id: "5", name: "Interactive Ad", description: "Interact with an ad", points: 30, icon: "finger-print" },
];

const bannerTasks: Task[] = [
  { id: "6", name: "View Banner", description: "View a banner for 5 seconds", points: 5, icon: "image" },
  { id: "7", name: "Banner Engagement", description: "Tap and view banner content", points: 10, icon: "images" },
];

function TaskCard({ task, color }: { task: Task; color: string }) {
  const colorStyles: Record<string, { bg: string; text: string }> = {
    green: { bg: "bg-green-100", text: "text-green-600" },
    blue: { bg: "bg-blue-100", text: "text-blue-600" },
    purple: { bg: "bg-purple-100", text: "text-purple-600" },
  };

  const style = colorStyles[color];

  return (
    <TouchableOpacity className="bg-white rounded-xl p-4 mb-3 flex-row items-center shadow-sm">
      <View className={`w-12 h-12 ${style.bg} rounded-full items-center justify-center`}>
        <Ionicons name={task.icon} size={24} color={color === "green" ? "#16A34A" : color === "blue" ? "#2563EB" : "#9333EA"} />
      </View>
      <View className="flex-1 ml-4">
        <Text className="text-gray-900 font-semibold">{task.name}</Text>
        <Text className="text-gray-500 text-sm">{task.description}</Text>
      </View>
      <View className="bg-amber-100 px-3 py-1 rounded-full">
        <Text className="text-amber-600 font-semibold">+{task.points}</Text>
      </View>
    </TouchableOpacity>
  );
}

function SectionHeader({ title, subtitle, icon }: { title: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View className="flex-row items-center mb-3 mt-6">
      <Ionicons name={icon} size={20} color="#374151" />
      <View className="ml-2">
        <Text className="text-lg font-semibold text-gray-900">{title}</Text>
        <Text className="text-gray-400 text-sm">{subtitle}</Text>
      </View>
    </View>
  );
}

export default function TasksScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-6 pt-6">
        <Text className="text-2xl font-bold text-gray-900">Tasks</Text>
        <Text className="text-gray-500">Complete tasks to earn points</Text>
      </View>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <SectionHeader
          title="Rewarded Videos"
          subtitle="Earn up to 75 points"
          icon="videocam"
        />
        {rewardedVideoTasks.map((task) => (
          <TaskCard key={task.id} task={task} color="green" />
        ))}

        <SectionHeader
          title="Interstitial Ads"
          subtitle="Earn up to 30 points"
          icon="square"
        />
        {interstitialTasks.map((task) => (
          <TaskCard key={task.id} task={task} color="blue" />
        ))}

        <SectionHeader
          title="Banner Views"
          subtitle="Earn up to 10 points"
          icon="image"
        />
        {bannerTasks.map((task) => (
          <TaskCard key={task.id} task={task} color="purple" />
        ))}

        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
