import { useState } from "react";
import { View, Text, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import ThemeButton from "@/components/ui/ThemeButton";

const USER_POINTS = 12450;
const MIN_POINTS = 1000;

export default function WithdrawScreen() {
  const { user } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const canWithdraw = USER_POINTS >= MIN_POINTS && phoneNumber.length >= 10;

  const handleWithdraw = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert("Error", "Please enter your phone number");
      return;
    }

    if (phoneNumber.length < 10) {
      Alert.alert("Error", "Please enter a valid phone number");
      return;
    }

    if (USER_POINTS < MIN_POINTS) {
      Alert.alert("Error", `You need at least ${MIN_POINTS} points to withdraw`);
      return;
    }

    setIsLoading(true);
    try {
      await addDoc(collection(db, "withdrawRequests"), {
        oderId: `ORD-${Date.now()}`,
        userId: user?.uid || "",
        userEmail: user?.email || "",
        phoneNumber: phoneNumber.trim(),
        points: USER_POINTS,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      Alert.alert(
        "Request Submitted",
        `Your withdrawal request for ${USER_POINTS.toLocaleString()} points has been submitted. The reward will be sent to ${phoneNumber} within 24-48 hours.`,
        [{ text: "OK", onPress: () => setPhoneNumber("") }]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to submit withdrawal request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-6 pt-6">
        <Text className="text-2xl font-bold text-gray-900">Withdraw</Text>
        <Text className="text-gray-500 mb-6">Send rewards to your mobile banking</Text>

        {/* Points Balance Card */}
        <View className="bg-blue-500 rounded-2xl p-6 mb-6">
          <Text className="text-white/70 text-sm">Available Balance</Text>
          <Text className="text-white text-3xl font-bold">
            {USER_POINTS.toLocaleString()} Points
          </Text>
          <Text className="text-white/70 text-sm mt-1">
            ≈ ${(USER_POINTS / 100).toFixed(2)} USD value
          </Text>
        </View>

        {/* Minimum Points Info */}
        <View className="bg-amber-50 rounded-xl p-4 mb-6 flex-row items-center border border-amber-200">
          <Ionicons name="information-circle" size={24} color="#D97706" />
          <Text className="text-amber-800 ml-3 flex-1 text-sm">
            Minimum {MIN_POINTS.toLocaleString()} points required to withdraw
          </Text>
        </View>

        {/* Phone Number Input */}
        <View className="mb-6">
          <Text className="text-gray-700 mb-2 font-medium">Phone Number</Text>
          <View className="flex-row items-center bg-white border border-gray-300 rounded-xl overflow-hidden">
            <View className="px-4 py-4 bg-gray-50 border-r border-gray-300">
              <Text className="text-gray-600 font-medium">+880</Text>
            </View>
            <TextInput
              className="flex-1 px-4 py-4 text-gray-900"
              placeholder="Enter your phone number"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              maxLength={11}
              editable={!isLoading}
            />
          </View>
          <Text className="text-gray-400 text-sm mt-2">
            Reward will be sent to this mobile banking number
          </Text>
        </View>

        {/* Withdraw Button */}
        <ThemeButton
          title={isLoading ? "Processing..." : `Withdraw ${USER_POINTS.toLocaleString()} Points`}
          onPress={handleWithdraw}
          disabled={!canWithdraw || isLoading}
        />

        {/* Processing Time Note */}
        <View className="mt-6 flex-row items-center justify-center">
          <Ionicons name="time-outline" size={16} color="#9CA3AF" />
          <Text className="text-gray-400 text-sm ml-2">
            Processing time: 24-48 hours
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
