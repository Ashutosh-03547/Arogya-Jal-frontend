import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const sampleAlerts = [
  {
    id: 1,
    type: "Water",
    title: "High Turbidity in Well #3",
    description: "Water testing indicates unsafe turbidity levels.",
    severity: "High",
    date: "13 Sep 2025, 5:20 PM",
  },
  {
    id: 2,
    type: "Health",
    title: "5 Cases of Diarrhea Reported",
    description: "Cluster detected in Gangaur village.",
    severity: "Medium",
    date: "13 Sep 2025, 11:00 AM",
  },
  {
    id: 3,
    type: "Water",
    title: "pH Imbalance in River Source",
    description: "pH levels dropped below safe threshold.",
    severity: "Low",
    date: "12 Sep 2025, 6:40 PM",
  },
];

export default function viewalert() {
  const [alerts, setAlerts] = useState(sampleAlerts);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "#DC2626"; // red
      case "Medium":
        return "#F59E0B"; // yellow
      default:
        return "#10B981"; // green
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Community Alerts</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {alerts.map((alert) => (
          <View key={alert.id} style={styles.card}>
            <View style={styles.row}>
              <Ionicons
                name={
                  alert.severity === "High"
                    ? "alert-circle"
                    : alert.severity === "Medium"
                    ? "alert"
                    : "information-circle"
                }
                size={28}
                color={getSeverityColor(alert.severity)}
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{alert.title}</Text>
                <Text style={styles.description}>{alert.description}</Text>
                <Text style={styles.date}>{alert.date}</Text>
              </View>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: getSeverityColor(alert.severity) },
                ]}
              >
                <Text style={styles.badgeText}>{alert.severity}</Text>
              </View>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionText}>Mark as Read</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  description: {
    fontSize: 14,
    color: "#4B5563",
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    marginTop: 12,
    justifyContent: "flex-end",
  },
  actionBtn: {
    marginLeft: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6366F1",
  },
});
