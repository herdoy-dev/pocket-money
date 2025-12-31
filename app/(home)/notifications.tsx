import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface NotificationSettings {
  pushEnabled: boolean;
  taskReminders: boolean;
  withdrawalUpdates: boolean;
  promotionalOffers: boolean;
  weeklySummary: boolean;
}

const DEFAULT_SETTINGS: NotificationSettings = {
  pushEnabled: true,
  taskReminders: true,
  withdrawalUpdates: true,
  promotionalOffers: false,
  weeklySummary: true,
};

export default function NotificationsScreen() {
  const [settings, setSettings] = useState<NotificationSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem("notificationSettings");
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch (error) {
      console.log("Error loading settings:", error);
    }
  };

  const saveSettings = async (newSettings: NotificationSettings) => {
    try {
      await AsyncStorage.setItem("notificationSettings", JSON.stringify(newSettings));
    } catch (error) {
      console.log("Error saving settings:", error);
    }
  };

  const toggleSetting = (key: keyof NotificationSettings) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const SettingRow = ({
    icon,
    title,
    description,
    value,
    onToggle,
    disabled = false,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    value: boolean;
    onToggle: () => void;
    disabled?: boolean;
  }) => (
    <View className={`flex-row items-center py-4 ${disabled ? "opacity-50" : ""}`}>
      <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
        <Ionicons name={icon} size={20} color="#374151" />
      </View>
      <View className="flex-1 ml-4">
        <Text className="text-gray-900 font-medium">{title}</Text>
        <Text className="text-gray-500 text-sm">{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: "#D1D5DB", true: "#93C5FD" }}
        thumbColor={value ? "#3B82F6" : "#9CA3AF"}
        disabled={disabled}
      />
    </View>
  );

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
          Notifications
        </Text>
      </View>

      <View className="flex-1 px-6 pt-6">
        {/* Master Toggle */}
        <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <SettingRow
            icon="notifications"
            title="Push Notifications"
            description="Enable or disable all notifications"
            value={settings.pushEnabled}
            onToggle={() => toggleSetting("pushEnabled")}
          />
        </View>

        {/* Individual Settings */}
        <Text className="text-gray-500 text-sm mb-2 ml-1">NOTIFICATION TYPES</Text>
        <View className="bg-white rounded-xl px-4 shadow-sm">
          <SettingRow
            icon="alarm"
            title="Task Reminders"
            description="Get reminded about available tasks"
            value={settings.taskReminders}
            onToggle={() => toggleSetting("taskReminders")}
            disabled={!settings.pushEnabled}
          />

          <View className="border-t border-gray-100" />

          <SettingRow
            icon="wallet"
            title="Withdrawal Updates"
            description="Status updates on your withdrawals"
            value={settings.withdrawalUpdates}
            onToggle={() => toggleSetting("withdrawalUpdates")}
            disabled={!settings.pushEnabled}
          />

          <View className="border-t border-gray-100" />

          <SettingRow
            icon="megaphone"
            title="Promotional Offers"
            description="Special offers and bonus opportunities"
            value={settings.promotionalOffers}
            onToggle={() => toggleSetting("promotionalOffers")}
            disabled={!settings.pushEnabled}
          />

          <View className="border-t border-gray-100" />

          <SettingRow
            icon="stats-chart"
            title="Weekly Summary"
            description="Weekly earnings and activity report"
            value={settings.weeklySummary}
            onToggle={() => toggleSetting("weeklySummary")}
            disabled={!settings.pushEnabled}
          />
        </View>

        {/* Info Note */}
        <View className="mt-6 flex-row items-start">
          <Ionicons name="information-circle" size={20} color="#9CA3AF" />
          <Text className="text-gray-400 text-sm ml-2 flex-1">
            Notification preferences are saved automatically. You can change these settings at any time.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
