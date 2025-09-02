import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SettingItem = ({ icon, title, value, onPress, showArrow = true, textColor = "#007AFF" }) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress}>
    <Text style={styles.settingTitle}>{title}</Text>
    <View style={styles.settingRight}>
      <Text style={[styles.settingValue, { color: textColor }]}>{value}</Text>
      {showArrow && <Ionicons name="chevron-forward" size={16} color="#C7C7CC" />}
    </View>
  </TouchableOpacity>
);

const SettingSwitch = ({ title, value, onValueChange }) => (
  <View style={styles.settingItem}>
    <Text style={styles.settingTitle}>{title}</Text>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: "#E5E5E7", true: "#007AFF" }}
      thumbColor={"#FFFFFF"}
    />
  </View>
);

export default function SettingsScreen() {
  const [darkTheme, setDarkTheme] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(true);

  const handleCurrencyPress = () => {
    Alert.alert("Currency", "Currency selection feature");
  };

  const handleCategoryPress = () => {
    Alert.alert("Default Category", "Category selection feature");
  };

  const handlePinPress = () => {
    Alert.alert("PIN Protection", "PIN setup feature");
  };

  const handleExportPress = () => {
    Alert.alert("Export Data", "Data export feature");
  };

  const handleClearPress = () => {
    Alert.alert(
      "Clear All Data",
      "Are you sure you want to clear all data? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive" },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.settingsContainer}>
          <SettingItem
            title="Currency"
            value="USD ($)"
            onPress={handleCurrencyPress}
          />
          
          <SettingItem
            title="Default Category"
            value="Food"
            onPress={handleCategoryPress}
          />
          
          <SettingSwitch
            title="Dark Theme"
            value={darkTheme}
            onValueChange={setDarkTheme}
          />
          
          <SettingSwitch
            title="Biometric Authentication"
            value={biometricAuth}
            onValueChange={setBiometricAuth}
          />
          
          <SettingItem
            title="PIN Protection"
            value="Off"
            onPress={handlePinPress}
            textColor="#8E8E93"
          />
          
          <SettingItem
            title="Export Data"
            value="📤"
            onPress={handleExportPress}
            showArrow={false}
          />
          
          <SettingItem
            title="Clear All Data"
            value="🗑️"
            onPress={handleClearPress}
            textColor="#FF3B30"
            showArrow={false}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
  settingsContainer: {
    backgroundColor: "#FFFFFF",
    marginTop: 0,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  settingTitle: {
    fontSize: 16,
    color: "#1D1D1F",
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  settingValue: {
    fontSize: 16,
    fontWeight: "500",
  },
});
