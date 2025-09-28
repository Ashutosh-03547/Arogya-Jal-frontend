import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    LayoutAnimation,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    UIManager,
    View
} from "react-native";

// Enable LayoutAnimation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const tipsData = [
  {
    id: 1,
    category: "Hygiene",
    title: "Wash Hands Regularly",
    description:
      "Always wash your hands with soap and clean water before eating and after using the toilet. This reduces the risk of diarrhea and cholera.",
    steps: [
      "Wet hands with clean running water",
      "Apply soap and lather for at least 20 seconds",
      "Scrub between fingers and under nails",
      "Rinse thoroughly and dry with clean towel"
    ],
    importance: "Prevents 50% of respiratory infections and 30% of diarrheal diseases"
  },
  {
    id: 2,
    category: "Water Safety",
    title: "Boil Drinking Water",
    description:
      "If you are unsure about water quality, boil it for at least 5 minutes before drinking. This kills harmful bacteria and viruses.",
    steps: [
      "Use clean pot for boiling water",
      "Bring water to rolling boil",
      "Boil for minimum 5 minutes",
      "Let it cool before drinking",
      "Store in clean covered container"
    ],
    importance: "Eliminates 99.9% of harmful pathogens including cholera, typhoid, and hepatitis"
  },
  {
    id: 3,
    category: "Disease Prevention",
    title: "Seek Medical Help Early",
    description:
      "If you or your family show symptoms like diarrhea, vomiting, or fever, report them immediately to your ASHA worker or local clinic.",
    steps: [
      "Monitor symptoms daily",
      "Keep record of temperature and symptoms",
      "Contact ASHA worker within 24 hours",
      "Follow prescribed treatment strictly",
      "Isolate if contagious disease suspected"
    ],
    importance: "Early detection reduces treatment costs by 60% and prevents complications"
  },
  {
    id: 4,
    category: "Nutrition",
    title: "Eat Fresh Fruits & Vegetables",
    description:
      "A balanced diet boosts immunity. Wash fruits and vegetables with clean water before eating.",
    steps: [
      "Eat 5 portions of fruits/vegetables daily",
      "Wash thoroughly with clean water",
      "Include variety of colors in diet",
      "Consume within 2 days of purchase",
      "Choose seasonal local produce"
    ],
    importance: "Provides essential vitamins and minerals, boosts immunity by 40%"
  },
  {
    id: 5,
    category: "Hygiene",
    title: "Maintain Clean Environment",
    description:
      "Keep your living space clean and well-ventilated. Dispose of waste properly and maintain good sanitation.",
    steps: [
      "Sweep and mop floors daily",
      "Ensure proper ventilation",
      "Dispose waste in designated areas",
      "Clean toilets with disinfectant",
      "Keep kitchen surfaces clean"
    ],
    importance: "Reduces vector-borne diseases by 70% and respiratory infections"
  },
  {
    id: 6,
    category: "Water Safety",
    title: "Safe Water Storage",
    description:
      "Store drinking water in clean, covered containers. Clean storage containers regularly to prevent contamination.",
    steps: [
      "Use containers with tight-fitting lids",
      "Clean containers weekly with soap",
      "Use ladle instead of dipping cups",
      "Store in cool, dark place",
      "Replace stored water every 3 days"
    ],
    importance: "Prevents recontamination of safe water and waterborne diseases"
  },
  {
    id: 7,
    category: "Disease Prevention",
    title: "Vaccination Schedule",
    description:
      "Follow the complete vaccination schedule for children and adults. Vaccines prevent serious diseases and save lives.",
    steps: [
      "Keep vaccination records updated",
      "Follow government immunization calendar",
      "Get annual flu vaccination",
      "Complete full course of vaccines",
      "Consult healthcare provider for boosters"
    ],
    importance: "Prevents 95% of vaccine-preventable diseases and reduces child mortality"
  },
  {
    id: 8,
    category: "Nutrition",
    title: "Safe Food Practices",
    description:
      "Cook food thoroughly, eat while hot, and avoid street food. Proper food handling prevents foodborne illnesses.",
    steps: [
      "Cook food at high temperature (70°C+)",
      "Eat cooked food immediately",
      "Reheat leftover food properly",
      "Avoid raw or undercooked meat",
      "Use separate cutting boards for raw meat"
    ],
    importance: "Reduces foodborne illness by 85% and prevents food poisoning"
  }
];

const categoryColors = {
  "Hygiene": "#8B5CF6",
  "Water Safety": "#3B82F6",
  "Disease Prevention": "#EF4444",
  "Nutrition": "#10B981"
};

const categoryIcons = {
  "Hygiene": "hand-left-outline",
  "Water Safety": "water-outline",
  "Disease Prevention": "medkit-outline",
  "Nutrition": "nutrition-outline"
};

export default function HealthTips() {
  const [expanded, setExpanded] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(expanded === id ? null : id);
  };

  return (
    <View style={styles.container}>
      {/* Header with gradient background */}
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Health Tips</Text>
        <Text style={styles.subHeader}>Essential guidelines for healthy living</Text>
      </View>

      <ScrollView 
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tipsData.map((tip) => (
          <View key={tip.id} style={styles.card}>
            <TouchableOpacity
              style={styles.cardHeader}
              onPress={() => toggleExpand(tip.id)}
              activeOpacity={0.7}
            >
              <View style={styles.cardHeaderLeft}>
                <View style={[styles.iconContainer, { backgroundColor: categoryColors[tip.category] + '20' }]}>
                  <Ionicons
                    name={categoryIcons[tip.category]}
                    size={24}
                    color={categoryColors[tip.category]}
                  />
                </View>
                <View style={styles.titleContainer}>
                  <Text style={styles.categoryText}>{tip.category}</Text>
                  <Text style={styles.cardTitle}>{tip.title}</Text>
                </View>
              </View>
              <View style={[styles.chevronContainer, expanded === tip.id && styles.chevronExpanded]}>
                <Ionicons
                  name={expanded === tip.id ? "chevron-up" : "chevron-down"}
                  size={20}
                  color="#6B7280"
                />
              </View>
            </TouchableOpacity>

            {expanded === tip.id && (
              <View style={styles.cardContent}>
                <Text style={styles.description}>{tip.description}</Text>
                
                <View style={styles.stepsContainer}>
                  <Text style={styles.stepsTitle}>Steps to Follow:</Text>
                  {tip.steps.map((step, index) => (
                    <View key={index} style={styles.stepItem}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.stepText}>{step}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.importanceContainer}>
                  <View style={styles.importanceHeader}>
                    <Ionicons name="information-circle" size={18} color="#3B82F6" />
                    <Text style={styles.importanceTitle}>Why It Matters</Text>
                  </View>
                  <Text style={styles.importanceText}>{tip.importance}</Text>
                </View>
              </View>
            )}
          </View>
        ))}
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  headerContainer: {
    backgroundColor: "#6366F1",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
  },
  subHeader: {
    fontSize: 16,
    color: "#E0E7FF",
    textAlign: "center",
    opacity: 0.9,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  cardHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  titleContainer: {
    flex: 1,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    lineHeight: 20,
  },
  chevronContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: '0deg' }],
  },
  chevronExpanded: {
    backgroundColor: "#EEF2FF",
  },
  cardContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  description: {
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 22,
    marginBottom: 20,
  },
  stepsContainer: {
    marginBottom: 20,
  },
  stepsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 1,
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
  },
  importanceContainer: {
    backgroundColor: "#F0F9FF",
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#3B82F6",
  },
  importanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  importanceTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E40AF",
    marginLeft: 6,
  },
  importanceText: {
    fontSize: 13,
    color: "#1E40AF",
    lineHeight: 18,
    fontStyle: "italic",
  },
  bottomSpacing: {
    height: 20,
  },
});