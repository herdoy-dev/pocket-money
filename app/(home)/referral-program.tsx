import { View, Text, TouchableOpacity, Share, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useAuth } from "@/context/AuthContext";

const REFERRAL_BONUS = 500;
const FRIENDS_INVITED = 3;
const BONUS_EARNED = 1500;

export default function ReferralProgramScreen() {
  const { user } = useAuth();

  // Generate referral code from user ID
  const referralCode = user?.uid?.slice(0, 8).toUpperCase() || "POCKET123";

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(referralCode);
    Alert.alert("Copied!", "Referral code copied to clipboard");
  };

  const shareReferralCode = async () => {
    try {
      await Share.share({
        message: `Join Pocket Money and earn points by watching ads! Use my referral code: ${referralCode} to get ${REFERRAL_BONUS} bonus points. Download now!`,
      });
    } catch (error) {
      console.log("Error sharing:", error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="flex-row items-center px-6 py-4 bg-white">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color="#374151" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-gray-900 ml-2">
          Referral Program
        </Text>
      </View>

      <View className="flex-1 px-6 pt-6">
        {/* Referral Banner */}
        <View className="bg-blue-500 rounded-2xl p-6 mb-6">
          <View className="flex-row items-center mb-3">
            <Ionicons name="gift" size={28} color="white" />
            <Text className="text-white text-xl font-bold ml-3">
              Invite & Earn
            </Text>
          </View>
          <Text className="text-white/80">
            Invite friends and earn {REFERRAL_BONUS} points for each friend who joins!
          </Text>
        </View>

        {/* Referral Code Box */}
        <View className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <Text className="text-gray-500 text-sm mb-2">Your Referral Code</Text>
          <View className="flex-row items-center justify-between bg-gray-50 rounded-xl p-4">
            <Text className="text-2xl font-bold text-gray-900 tracking-widest">
              {referralCode}
            </Text>
            <TouchableOpacity
              onPress={copyToClipboard}
              className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center"
            >
              <Ionicons name="copy-outline" size={20} color="#2563EB" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row mb-6">
          <View className="flex-1 bg-white rounded-xl p-4 mr-2 shadow-sm">
            <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center mb-2">
              <Ionicons name="people" size={20} color="#16A34A" />
            </View>
            <Text className="text-gray-500 text-sm">Friends Invited</Text>
            <Text className="text-gray-900 text-xl font-bold">{FRIENDS_INVITED}</Text>
          </View>
          <View className="flex-1 bg-white rounded-xl p-4 ml-2 shadow-sm">
            <View className="w-10 h-10 bg-amber-100 rounded-full items-center justify-center mb-2">
              <Ionicons name="wallet" size={20} color="#D97706" />
            </View>
            <Text className="text-gray-500 text-sm">Bonus Earned</Text>
            <Text className="text-gray-900 text-xl font-bold">{BONUS_EARNED}</Text>
          </View>
        </View>

        {/* How it Works */}
        <View className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <Text className="text-gray-900 font-semibold mb-4">How it Works</Text>

          <View className="flex-row items-center mb-3">
            <View className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center">
              <Text className="text-white font-bold">1</Text>
            </View>
            <Text className="text-gray-600 ml-3 flex-1">
              Share your referral code with friends
            </Text>
          </View>

          <View className="flex-row items-center mb-3">
            <View className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center">
              <Text className="text-white font-bold">2</Text>
            </View>
            <Text className="text-gray-600 ml-3 flex-1">
              Friends sign up using your code
            </Text>
          </View>

          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center">
              <Text className="text-white font-bold">3</Text>
            </View>
            <Text className="text-gray-600 ml-3 flex-1">
              You both earn {REFERRAL_BONUS} bonus points!
            </Text>
          </View>
        </View>

        {/* Share Button */}
        <TouchableOpacity
          className="bg-blue-500 rounded-xl py-4 flex-row items-center justify-center"
          onPress={shareReferralCode}
        >
          <Ionicons name="share-social" size={24} color="white" />
          <Text className="text-white font-semibold text-lg ml-2">
            Share Invite Link
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
