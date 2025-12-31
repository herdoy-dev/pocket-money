import { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Linking, Alert, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const FAQ_DATA = [
  {
    id: "1",
    question: "How do I earn points?",
    answer: "You can earn points by completing tasks such as watching video ads, viewing interstitial ads, and engaging with banner ads. Each task type offers different point rewards.",
  },
  {
    id: "2",
    question: "How do I withdraw my points?",
    answer: "Go to the Withdraw tab, enter your mobile banking phone number, and submit a withdrawal request. You need a minimum of 1,000 points to withdraw. Withdrawals are processed within 24-48 hours.",
  },
  {
    id: "3",
    question: "Why is my withdrawal pending?",
    answer: "Withdrawal requests are manually reviewed and processed within 24-48 hours. You'll receive a notification once your withdrawal is completed.",
  },
  {
    id: "4",
    question: "How does the referral program work?",
    answer: "Share your unique referral code with friends. When they sign up using your code, both you and your friend earn 500 bonus points!",
  },
  {
    id: "5",
    question: "Is my data safe?",
    answer: "Yes! We use industry-standard encryption to protect your personal information. We never share your data with third parties without your consent.",
  },
];

export default function HelpSupportScreen() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleContactSupport = () => {
    Linking.openURL("mailto:support@pocketmoney.com?subject=Support Request");
  };

  const FAQItem = ({ item }: { item: typeof FAQ_DATA[0] }) => {
    const isExpanded = expandedId === item.id;

    return (
      <TouchableOpacity
        className="bg-white rounded-xl mb-3 shadow-sm overflow-hidden"
        onPress={() => setExpandedId(isExpanded ? null : item.id)}
        activeOpacity={0.7}
      >
        <View className="flex-row items-center p-4">
          <View className="flex-1">
            <Text className="text-gray-900 font-medium">{item.question}</Text>
          </View>
          <Ionicons
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={20}
            color="#9CA3AF"
          />
        </View>
        {isExpanded && (
          <View className="px-4 pb-4 pt-0">
            <Text className="text-gray-600 leading-6">{item.answer}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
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
          Help & Support
        </Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-6">
          {/* Contact Support */}
          <TouchableOpacity
            className="bg-blue-500 rounded-xl p-4 mb-6 flex-row items-center"
            onPress={handleContactSupport}
          >
            <View className="w-12 h-12 bg-blue-400 rounded-full items-center justify-center">
              <Ionicons name="mail" size={24} color="white" />
            </View>
            <View className="flex-1 ml-4">
              <Text className="text-white font-semibold text-lg">Contact Support</Text>
              <Text className="text-white/80">Get help via email</Text>
            </View>
            <Ionicons name="arrow-forward" size={24} color="white" />
          </TouchableOpacity>

          {/* FAQ Section */}
          <Text className="text-gray-500 text-sm mb-3 ml-1">
            FREQUENTLY ASKED QUESTIONS
          </Text>
          {FAQ_DATA.map((item) => (
            <FAQItem key={item.id} item={item} />
          ))}

          {/* About Section */}
          <Text className="text-gray-500 text-sm mb-3 ml-1 mt-6">ABOUT</Text>
          <View className="bg-white rounded-xl shadow-sm mb-6">
            <View className="flex-row items-center p-4 border-b border-gray-100">
              <Ionicons name="information-circle-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">App Version</Text>
              <Text className="text-gray-500">1.0.0</Text>
            </View>

            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-gray-100"
              onPress={() => Alert.alert(
                "Terms of Service",
                "By using Pocket Money, you agree to:\n\n• Complete tasks honestly and fairly\n• Not use automated tools or bots\n• Provide accurate withdrawal information\n• Accept that points have no cash value until withdrawn\n• Follow all applicable laws and regulations\n\nViolation of these terms may result in account suspension.",
                [{ text: "OK" }]
              )}
            >
              <Ionicons name="document-text-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Terms of Service</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4"
              onPress={() => Alert.alert(
                "Privacy Policy",
                "We respect your privacy:\n\n• We collect only necessary information (email, phone for withdrawals)\n• Your data is encrypted and securely stored\n• We never sell your personal information\n• You can request data deletion anytime\n• We use analytics to improve the app experience\n\nContact support@pocketmoney.com for privacy concerns.",
                [{ text: "OK" }]
              )}
            >
              <Ionicons name="lock-closed-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-900">Privacy Policy</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View className="items-center mb-8">
            <Image
              source={require("@/assets/images/icon.png")}
              className="w-16 h-16 rounded-xl mb-3"
            />
            <Text className="text-gray-400 text-sm">Made with ❤️</Text>
            <Text className="text-gray-400 text-sm">Pocket Money © 2024</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
