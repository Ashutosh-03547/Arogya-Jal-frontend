import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useEffect, useState } from "react";
import i18n from '../../localization';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getUserData } from "../../utils/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import { ActivityIndicator } from "react-native";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState((i18n as any).locale ? (i18n as any).locale.slice(0,2) : 'en');
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError("");
      try {
        const token = await AsyncStorage.getItem('jwtToken');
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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="large" color="#6366F1" style={{ marginTop: 40 }} />
        ) : error ? (
          <Text style={{ color: "#DC2626", textAlign: "center", marginTop: 40 }}>{error}</Text>
        ) : (
        <View style={styles.profileCard}>
          <Image
            source={{
              uri: user?.avatarUrl || "https://static.vecteezy.com/system/resources/previews/001/545/967/non_2x/indian-woman-s-face-avatar-free-vector.jpg",
            }}
            style={styles.avatar}
            contentFit="cover"
          />
          <Text style={styles.name}>{user?.FirstName} {user?.middleName} {user?.lastName}</Text>
          <Text style={styles.village}>{user?.Address?.Village || (i18n as any).t('villageNotSet')}</Text>
          <Text style={styles.phone}>+91 {user?.PhoneNumber}</Text>
        </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="create-outline" size={22} color="#6366F1" />
            <Text style={styles.actionText}>{(i18n as any).t('editProfile')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={() => setLanguageModalVisible(true)}>
            <Ionicons name="language-outline" size={22} color="#6366F1" />
            <Text style={styles.actionText}>{(i18n as any).t('changeLanguage')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="call-outline" size={22} color="#6366F1" />
            <Text style={styles.actionText}>{(i18n as any).t('contactSupport')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={async () => {
              await AsyncStorage.removeItem('jwtToken');
              router.replace('/auth/login');
            }}
          >
            <Ionicons name="log-out-outline" size={22} color="#DC2626" />
            <Text style={[styles.actionText, { color: "#DC2626" }]}> 
              {(i18n as any).t('logout')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Language Picker Modal */}
        {languageModalVisible && (
          <View style={styles.languageModalOverlay}>
            <View style={styles.languageModal}>
              <Text style={styles.languageModalTitle}>{(i18n as any).t('selectLanguage')}</Text>
              <TouchableOpacity
                style={styles.languageOption}
                onPress={() => {
                  (i18n as any).locale = 'en';
                  setSelectedLanguage('en');
                  setLanguageModalVisible(false);
                }}
              >
                <Text style={selectedLanguage === 'en' ? styles.languageSelected : styles.languageText}>{(i18n as any).t('english')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.languageOption}
                onPress={() => {
                  (i18n as any).locale = 'hi';
                  setSelectedLanguage('hi');
                  setLanguageModalVisible(false);
                }}
              >
                <Text style={selectedLanguage === 'hi' ? styles.languageSelected : styles.languageText}>{(i18n as any).t('hindi')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.languageOption}
                onPress={() => {
                  (i18n as any).locale = 'as';
                  setSelectedLanguage('as');
                  setLanguageModalVisible(false);
                }}
              >
                <Text style={selectedLanguage === 'as' ? styles.languageSelected : styles.languageText}>{(i18n as any).t('assamese')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.languageCancel} onPress={() => setLanguageModalVisible(false)}>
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
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  profileCard: {
    backgroundColor: "#6366F1",
    alignItems: "center",
    padding: 24,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 24,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  village: {
    fontSize: 14,
    color: "#fff",
    marginTop: 4,
  },
  phone: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginTop: 2,
  },
  actions: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  actionText: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  languageModalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  languageModal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: 280,
    alignItems: 'center',
    elevation: 8,
  },
  languageModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 18,
    color: '#6366F1',
  },
  languageOption: {
    paddingVertical: 10,
    width: '100%',
    alignItems: 'center',
  },
  languageText: {
    fontSize: 16,
    color: '#374151',
  },
  languageSelected: {
    fontSize: 16,
    color: '#6366F1',
    fontWeight: '700',
  },
  languageCancel: {
    marginTop: 16,
    paddingVertical: 8,
    width: '100%',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  languageCancelText: {
    fontSize: 15,
    color: '#DC2626',
    fontWeight: '500',
  },
});
