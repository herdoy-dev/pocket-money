import { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Alert, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  deleteUser,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import ThemeButton from "@/components/ui/ThemeButton";

export default function PrivacySecurityScreen() {
  const { user } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("Error", "New password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "New passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      if (auth.currentUser && user?.email) {
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(auth.currentUser, credential);
        await updatePassword(auth.currentUser, newPassword);

        Alert.alert("Success", "Password updated successfully");
        setShowPasswordModal(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (error: any) {
      if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
        Alert.alert("Error", "Current password is incorrect");
      } else {
        Alert.alert("Error", "Failed to update password. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => setShowDeleteModal(true),
        },
      ]
    );
  };

  const confirmDeleteAccount = async () => {
    if (!deletePassword) {
      Alert.alert("Error", "Please enter your password");
      return;
    }

    setIsLoading(true);
    try {
      if (auth.currentUser && user?.email) {
        const credential = EmailAuthProvider.credential(user.email, deletePassword);
        await reauthenticateWithCredential(auth.currentUser, credential);
        await deleteUser(auth.currentUser);
        router.replace("/(auth)/login");
      }
    } catch (error: any) {
      if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
        Alert.alert("Error", "Incorrect password");
      } else {
        Alert.alert("Error", "Failed to delete account. Please try again.");
      }
    } finally {
      setIsLoading(false);
      setDeletePassword("");
    }
  };

  const MenuItem = ({
    icon,
    title,
    description,
    onPress,
    danger = false,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    onPress: () => void;
    danger?: boolean;
  }) => (
    <TouchableOpacity
      className="flex-row items-center py-4"
      onPress={onPress}
    >
      <View className={`w-10 h-10 rounded-full items-center justify-center ${danger ? "bg-red-100" : "bg-gray-100"}`}>
        <Ionicons name={icon} size={20} color={danger ? "#DC2626" : "#374151"} />
      </View>
      <View className="flex-1 ml-4">
        <Text className={`font-medium ${danger ? "text-red-600" : "text-gray-900"}`}>{title}</Text>
        <Text className="text-gray-500 text-sm">{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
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
          Privacy & Security
        </Text>
      </View>

      <View className="flex-1 px-6 pt-6">
        {/* Security Section */}
        <Text className="text-gray-500 text-sm mb-2 ml-1">SECURITY</Text>
        <View className="bg-white rounded-xl px-4 shadow-sm mb-6">
          <MenuItem
            icon="key"
            title="Change Password"
            description="Update your account password"
            onPress={() => setShowPasswordModal(true)}
          />
        </View>

        {/* Account Section */}
        <Text className="text-gray-500 text-sm mb-2 ml-1">ACCOUNT</Text>
        <View className="bg-white rounded-xl px-4 shadow-sm mb-6">
          <MenuItem
            icon="trash"
            title="Delete Account"
            description="Permanently delete your account and data"
            onPress={handleDeleteAccount}
            danger
          />
        </View>

        {/* Info */}
        <View className="bg-blue-50 rounded-xl p-4 flex-row items-start">
          <Ionicons name="shield-checkmark" size={24} color="#2563EB" />
          <View className="ml-3 flex-1">
            <Text className="text-blue-900 font-medium mb-1">Your data is secure</Text>
            <Text className="text-blue-700 text-sm">
              We use industry-standard encryption to protect your personal information and transaction data.
            </Text>
          </View>
        </View>
      </View>

      {/* Change Password Modal */}
      <Modal
        visible={showPasswordModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView className="flex-1 bg-white">
          <View className="flex-row items-center px-6 py-4 border-b border-gray-200">
            <TouchableOpacity onPress={() => setShowPasswordModal(false)}>
              <Text className="text-blue-500 text-lg">Cancel</Text>
            </TouchableOpacity>
            <Text className="flex-1 text-xl font-bold text-gray-900 text-center">
              Change Password
            </Text>
            <View className="w-14" />
          </View>

          <View className="flex-1 px-6 pt-6">
            <View className="mb-4">
              <Text className="text-gray-700 mb-2 font-medium">Current Password</Text>
              <TextInput
                className="border border-gray-300 rounded-xl px-4 py-4 text-gray-900"
                placeholder="Enter current password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                value={currentPassword}
                onChangeText={setCurrentPassword}
                editable={!isLoading}
              />
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 mb-2 font-medium">New Password</Text>
              <TextInput
                className="border border-gray-300 rounded-xl px-4 py-4 text-gray-900"
                placeholder="Enter new password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
                editable={!isLoading}
              />
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 mb-2 font-medium">Confirm New Password</Text>
              <TextInput
                className="border border-gray-300 rounded-xl px-4 py-4 text-gray-900"
                placeholder="Confirm new password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                editable={!isLoading}
              />
            </View>

            <ThemeButton
              title={isLoading ? "Updating..." : "Update Password"}
              onPress={handleChangePassword}
              disabled={isLoading}
            />
          </View>
        </SafeAreaView>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        visible={showDeleteModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView className="flex-1 bg-white">
          <View className="flex-row items-center px-6 py-4 border-b border-gray-200">
            <TouchableOpacity onPress={() => {
              setShowDeleteModal(false);
              setDeletePassword("");
            }}>
              <Text className="text-blue-500 text-lg">Cancel</Text>
            </TouchableOpacity>
            <Text className="flex-1 text-xl font-bold text-gray-900 text-center">
              Delete Account
            </Text>
            <View className="w-14" />
          </View>

          <View className="flex-1 px-6 pt-6">
            <View className="bg-red-50 rounded-xl p-4 mb-6 flex-row items-start">
              <Ionicons name="warning" size={24} color="#DC2626" />
              <View className="ml-3 flex-1">
                <Text className="text-red-900 font-medium mb-1">This action is permanent</Text>
                <Text className="text-red-700 text-sm">
                  Your account and all associated data will be permanently deleted. This cannot be undone.
                </Text>
              </View>
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 mb-2 font-medium">Enter your password to confirm</Text>
              <TextInput
                className="border border-gray-300 rounded-xl px-4 py-4 text-gray-900"
                placeholder="Enter your password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                value={deletePassword}
                onChangeText={setDeletePassword}
                editable={!isLoading}
              />
            </View>

            <TouchableOpacity
              className={`bg-red-500 rounded-xl py-4 ${isLoading || !deletePassword ? "opacity-50" : ""}`}
              onPress={confirmDeleteAccount}
              disabled={isLoading || !deletePassword}
            >
              <Text className="text-white text-center font-semibold text-lg">
                {isLoading ? "Deleting..." : "Delete My Account"}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
