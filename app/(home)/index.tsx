import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 pt-6">
        <Text className="text-2xl font-bold text-gray-900 mb-2">
          Welcome to Pocket Money
        </Text>
        <Text className="text-gray-500 mb-8">
          Manage your finances with ease
        </Text>

        <View className="bg-blue-500 rounded-2xl p-6 mb-6">
          <Text className="text-white text-sm mb-1">Total Balance</Text>
          <Text className="text-white text-3xl font-bold">$0.00</Text>
        </View>

        <Text className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </Text>

        <View className="flex-row justify-between">
          <View className="bg-gray-100 rounded-xl p-4 items-center flex-1 mr-2">
            <Text className="text-gray-900 font-medium">Add Money</Text>
          </View>
          <View className="bg-gray-100 rounded-xl p-4 items-center flex-1 ml-2">
            <Text className="text-gray-900 font-medium">Send Money</Text>
          </View>
        </View>

        <Text className="text-lg font-semibold text-gray-900 mt-8 mb-4">
          Recent Transactions
        </Text>

        <View className="items-center py-8">
          <Text className="text-gray-400">No transactions yet</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
