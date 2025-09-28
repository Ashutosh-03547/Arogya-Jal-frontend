import { Ionicons } from "@expo/vector-icons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import i18n from "../../localization";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUserData } from "../../utils/api";
import {
  Dimensions,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(
    (i18n as any).locale ? (i18n as any).locale.slice(0, 2) : "en"
  );

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError("");
      try {
        const token = await AsyncStorage.getItem("jwtToken");
        console.log("Profile screen: JWT token:", token);
        if (!token) {
          setError("User not logged in.");
          setLoading(false);
          return;
        }
        const res = await getUserData(token);
        console.log("Profile screen: getUserData response:", res);
        if (res.success && res.user) {
          setUser(res.user);
        } else {
          setError(res.message || "Failed to fetch user data");
        }
      } catch (err) {
        setError("Error connecting to server.");
        console.log("Profile screen: fetchUser error:", err);
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  const cards = [
    {
      id: 1,
      title: (i18n as any).t('reportSymptoms') || 'Report Symptoms',
      icon: "assignment",
      iconLibrary: "MaterialIcons",
      color: "#EC4899",
      onPress: () => router.push("/screens/reports"),
    },
    {
      id: 2,
      title: (i18n as any).t('waterQuality') || 'Water Quality',
      icon: "water-sharp",
      iconLibrary: "Ionicons",
      color: "#06B6D4",
      onPress: () => router.push("/waterquality"),
    },
    {
      id: 3,
      title: (i18n as any).t('viewAlerts') || 'View Alerts',
      icon: "alert-box",
      iconLibrary: "MaterialCommunityIcons",
      color: "#F59E0B",
      onPress: () => router.push("/viewalert"),
    },
    {
      id: 4,
      title: (i18n as any).t('healthTips') || 'Health Tips',
      icon: "tips-and-updates",
      iconLibrary: "MaterialIcons",
      color: "#10B981",
      onPress: () => router.push("/healthtips"),
    },
  ];

  const renderIcon = (
    iconLibrary: string,
    iconName: string,
    size: number,
    color: string
  ) => {
    switch (iconLibrary) {
      case "MaterialIcons":
        return (
          <MaterialIcons name={iconName as any} size={size} color={color} />
        );
      case "MaterialCommunityIcons":
        return (
          <MaterialCommunityIcons
            name={iconName as any}
            size={size}
            color={color}
          />
        );
      default:
        return <Ionicons name={iconName as any} size={size} color={color} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={styles.headerDecoration} />
          <View style={styles.headerContent}>
            <View style={styles.userSection}>
              <Image
                source={{
                  uri:
                    user?.avatarUrl ||
                    "https://static.vecteezy.com/system/resources/previews/001/545/967/non_2x/indian-woman-s-face-avatar-free-vector.jpg",
                }}
                style={styles.avatar}
                contentFit="cover"
              />
              <View style={styles.userInfo}>
                <Text style={styles.greeting}>{(i18n as any).t('greeting')}</Text>
                <Text style={styles.userName}>
                  {user
                    ? `${user.FirstName} ${user.middleName} ${user.lastName}`
                    : (i18n as any).t('user') || 'User'}
                </Text>
                <Text style={styles.userVillage}>
                  {user?.Address?.Village || (i18n as any).t('villageNotSet')}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.langButton}
              onPress={() => setLanguageModalVisible(true)}
            >
              <Ionicons name="globe-outline" size={20} color="#6366F1" />
              <Text style={styles.langText}>
                {selectedLanguage.toUpperCase()}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.mainContent}>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.locationContainer}>
                <Ionicons name="location-sharp" size={18} color="#10B981" />
                <Text style={styles.locationText}>
                  {user?.Address?.Village
                    ? `${user.Address.Village} ${(i18n as any).t('welcome')}`
                    : (i18n as any).t('defaultWelcome')}
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.contactContainer}>
                <Ionicons name="call" size={18} color="#6366F1" />
                <Text style={styles.helplineText}>{(i18n as any).t('helplineNumber') || 'Helpline Number'}</Text>
                <TouchableOpacity
                  onPress={() => Linking.openURL("tel:+917727079678")}
                >
                  <Text style={styles.phoneNumber}>
                    {user?.PhoneNumber
                      ? `+91 ${user.PhoneNumber}`
                      : (i18n as any).t('defaultPhone') || '+91 77270 79678'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Services */}
          <View style={styles.servicesSection}>
            <Text style={styles.sectionTitle}>{(i18n as any).t('services') || 'Services'}</Text>
            <View style={styles.cardGrid}>
              {cards.map((card) => (
                <TouchableOpacity
                  key={card.id}
                  style={[styles.serviceCard, { backgroundColor: card.color }]}
                  onPress={card.onPress}
                >
                  <View style={styles.cardIconContainer}>
                    {renderIcon(card.iconLibrary, card.icon, 28, "#FFFFFF")}
                  </View>
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <View style={styles.cardArrow}>
                    <Ionicons
                      name="arrow-forward"
                      size={16}
                      color="rgba(255,255,255,0.8)"
                    />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActionsSection}>
            <Text style={styles.sectionTitle}>{(i18n as any).t('quickActions') || 'Quick Actions'}</Text>
            <View style={styles.quickActionsGrid}>
              <TouchableOpacity style={styles.quickActionButton}>
                <Ionicons name="calendar-outline" size={24} color="#6366F1" />
                <Text style={styles.quickActionText}>{(i18n as any).t('appointments') || 'Appointments'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionButton}>
                <Ionicons
                  name="document-text-outline"
                  size={24}
                  color="#6366F1"
                />
                <Text style={styles.quickActionText}>{(i18n as any).t('records') || 'Records'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionButton}>
                <Ionicons name="chatbubble-outline" size={24} color="#6366F1" />
                <Text style={styles.quickActionText}>{(i18n as any).t('support') || 'Support'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Language Picker Modal */}
        {languageModalVisible && (
          <View style={styles.languageModalOverlay}>
            <View style={styles.languageModal}>
              <Text style={styles.languageModalTitle}>
                {(i18n as any).t("selectLanguage")}
              </Text>
              <TouchableOpacity
                style={styles.languageOption}
                onPress={() => {
                  (i18n as any).locale = "en";
                  setSelectedLanguage("en");
                  setLanguageModalVisible(false);
                }}
              >
                <Text
                  style={
                    selectedLanguage === "en"
                      ? styles.languageSelected
                      : styles.languageText
                  }
                >
                  {(i18n as any).t("english")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.languageOption}
                onPress={() => {
                  (i18n as any).locale = "hi";
                  setSelectedLanguage("hi");
                  setLanguageModalVisible(false);
                }}
              >
                <Text
                  style={
                    selectedLanguage === "hi"
                      ? styles.languageSelected
                      : styles.languageText
                  }
                >
                  {(i18n as any).t("hindi")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.languageOption}
                onPress={() => {
                  (i18n as any).locale = "as";
                  setSelectedLanguage("as");
                  setLanguageModalVisible(false);
                }}
              >
                <Text
                  style={
                    selectedLanguage === "as"
                      ? styles.languageSelected
                      : styles.languageText
                  }
                >
                  {(i18n as any).t("assamese")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.languageCancel}
                onPress={() => setLanguageModalVisible(false)}
              >
                <Text style={styles.languageCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollView: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 30,
  },
  headerContainer: {
    backgroundColor: "#6366F1",
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    position: "relative",
    overflow: "hidden",
  },
  userVillage: {
    fontSize: 14,
    color: "#fff",
    marginTop: 2,
    fontWeight: "600",
  },
  headerDecoration: {
    position: "absolute",
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 75,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  userSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
    borderWidth: 3,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
    fontWeight: "500",
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 2,
  },
  langButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  langText: {
    marginLeft: 6,
    fontWeight: "600",
    color: "#FFFFFF",
    fontSize: 14,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -16,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  infoRow: {
    marginBottom: 16,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    marginLeft: 12,
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
    flex: 1,
  },
  contactContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  helplineText: {
    marginLeft: 12,
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
  },
  phoneNumber: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "700",
    color: "#6366F1",
    textDecorationLine: "underline",
  },
  servicesSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 20,
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  serviceCard: {
    width: (width - 56) / 2,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    position: "relative",
    minHeight: 140,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  cardIconContainer: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    lineHeight: 22,
  },
  cardArrow: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  quickActionsSection: {
    marginBottom: 50,
  },
  quickActionsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  quickActionText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  languageModalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  languageModal: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    width: 280,
    alignItems: "center",
    elevation: 8,
  },
  languageModalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 18,
    color: "#6366F1",
  },
  languageOption: {
    paddingVertical: 10,
    width: "100%",
    alignItems: "center",
  },
  languageText: {
    fontSize: 16,
    color: "#374151",
  },
  languageSelected: {
    fontSize: 16,
    color: "#6366F1",
    fontWeight: "700",
  },
  languageCancel: {
    marginTop: 16,
    paddingVertical: 8,
    width: "100%",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  languageCancelText: {
    fontSize: 15,
    color: "#DC2626",
    fontWeight: "500",
  },
});
