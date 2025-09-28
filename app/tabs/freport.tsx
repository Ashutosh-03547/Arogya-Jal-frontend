import React, { useCallback, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Dimensions,
    Platform,
    KeyboardAvoidingView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// Type definitions for form and symptoms
interface FormDataType {
    village_id: string;
    latitude: string;
    longitude: string;
    rainfall_mm: string;
    reported_cases: string;
}
interface SymptomType {
    diarrhea: string;
    vomiting: string;
    fever: string;
}

type FieldType = keyof FormDataType;
type SymptomKeyType = keyof SymptomType;

export default function FReport() {
    const [formData, setFormData] = useState<FormDataType>({
        village_id: "",
        latitude: "",
        longitude: "",
        rainfall_mm: "",
        reported_cases: "",
    });
    const [symptoms, setSymptoms] = useState<SymptomType>({
        diarrhea: "",
        vomiting: "",
        fever: "",
    });
    const [focusedField, setFocusedField] = useState<FieldType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleInputChange = useCallback((field: FieldType, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    }, []);

    const handleSymptomChange = useCallback((symptom: SymptomKeyType, value: string) => {
        setSymptoms((prev) => ({ ...prev, [symptom]: value }));
    }, []);

    const formatSymptomLabel = (key: SymptomKeyType) => {
        const labels: Record<SymptomKeyType, string> = {
            diarrhea: "Diarrhea Cases",
            vomiting: "Vomiting Cases",
            fever: "Fever Cases",
        };
        return labels[key];
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError("");
        const token = await AsyncStorage.getItem("jwtToken");
        if (!token) {
            setError("You must be logged in to submit a report.");
            setLoading(false);
            return;
        }
        // Prepare payload for backend
        const payload = {
            village_id: formData.village_id,
            location: {
                latitude: Number(formData.latitude),
                longitude: Number(formData.longitude),
            },
            rainfall_mm: Number(formData.rainfall_mm),
            reported_cases: Number(formData.reported_cases),
            symptom_diarrhea_cases: Number(symptoms.diarrhea) || 0,
            symptom_vomiting_cases: Number(symptoms.vomiting) || 0,
            symptom_fever_cases: Number(symptoms.fever) || 0,
        };
        console.log("Submitting payload:", payload);
        try {
            const response = await fetch(
                "https://sih-2025-backend-sandy.vercel.app/api/health/create-report",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(payload),
                }
            );
            const res = await response.json();
            console.log("Backend response:", res);
            if (res.success) {
                alert(res.message || "Report Submitted ✅");
                setFormData({
                    village_id: "",
                    latitude: "",
                    longitude: "",
                    rainfall_mm: "",
                    reported_cases: "",
                });
                setSymptoms({
                    diarrhea: "",
                    vomiting: "",
                    fever: "",
                });
                setFocusedField(null);
            } else {
                setError(res.message || "Failed to submit report");
            }
        } catch (err) {
            setError("Error connecting to server. Please try again.");
            console.log("Error during fetch:", err);
        }
        setLoading(false);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <View style={styles.headerDecoration} />
                <Text style={styles.title}>Report Symptoms</Text>
                <Text style={styles.subtitle}>
                    Help us track health conditions in your area
                </Text>
            </View>
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContainer}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.formCard}>
                        <Text style={styles.sectionTitle}>Submit Health Report</Text>
                        {/* Village ID */}
                        <View style={[styles.inputContainer, focusedField === "village_id" && styles.inputContainerFocused]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Village ID"
                                placeholderTextColor="#9CA3AF"
                                value={formData.village_id}
                                onChangeText={(text) => handleInputChange("village_id", text)}
                                onFocus={() => setFocusedField("village_id")}
                                onBlur={() => setFocusedField(null)}
                                autoCorrect={false}
                            />
                        </View>
                        {/* Latitude */}
                        <View style={[styles.inputContainer, focusedField === "latitude" && styles.inputContainerFocused]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Latitude"
                                placeholderTextColor="#9CA3AF"
                                value={formData.latitude}
                                onChangeText={(text) => handleInputChange("latitude", text)}
                                onFocus={() => setFocusedField("latitude")}
                                onBlur={() => setFocusedField(null)}
                                autoCorrect={false}
                                keyboardType="numeric"
                            />
                        </View>
                        {/* Longitude */}
                        <View style={[styles.inputContainer, focusedField === "longitude" && styles.inputContainerFocused]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Longitude"
                                placeholderTextColor="#9CA3AF"
                                value={formData.longitude}
                                onChangeText={(text) => handleInputChange("longitude", text)}
                                onFocus={() => setFocusedField("longitude")}
                                onBlur={() => setFocusedField(null)}
                                autoCorrect={false}
                                keyboardType="numeric"
                            />
                        </View>
                        {/* Rainfall MM */}
                        <View style={[styles.inputContainer, focusedField === "rainfall_mm" && styles.inputContainerFocused]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Rainfall (mm)"
                                placeholderTextColor="#9CA3AF"
                                value={formData.rainfall_mm}
                                onChangeText={(text) => handleInputChange("rainfall_mm", text)}
                                onFocus={() => setFocusedField("rainfall_mm")}
                                onBlur={() => setFocusedField(null)}
                                autoCorrect={false}
                                keyboardType="numeric"
                            />
                        </View>
                        {/* Reported Cases */}
                        <View style={[styles.inputContainer, focusedField === "reported_cases" && styles.inputContainerFocused]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Reported Cases"
                                placeholderTextColor="#9CA3AF"
                                value={formData.reported_cases}
                                onChangeText={(text) => handleInputChange("reported_cases", text)}
                                onFocus={() => setFocusedField("reported_cases")}
                                onBlur={() => setFocusedField(null)}
                                autoCorrect={false}
                                keyboardType="numeric"
                            />
                        </View>
                        {/* Disease Case Inputs */}
                        <Text style={styles.sectionTitle}>Disease Cases</Text>
                        <View style={styles.symptomsColumnContainer}>
                            {['diarrhea', 'vomiting', 'fever'].map((key) => (
                                <View key={key} style={styles.symptomInputRow}>
                                    <Text style={styles.diseaseNameLabel}>
                                        {key.charAt(0).toUpperCase() + key.slice(1)}
                                    </Text>
                                    <TextInput
                                        style={styles.symptomInput}
                                        placeholder="0"
                                        keyboardType="numeric"
                                        value={symptoms[key as SymptomKeyType]}
                                        onChangeText={(text) => handleSymptomChange(key as SymptomKeyType, text)}
                                    />
                                </View>
                            ))}
                        </View>
                        {/* Error Message */}
                        {error ? <Text style={styles.errorText}>{error}</Text> : null}
                        {/* Submit Button */}
                        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading}>
                            <Text style={styles.submitButtonText}>{loading ? "Submitting..." : "Submit Report"}</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    symptomsColumnContainer: {
        flexDirection: 'column',
        marginBottom: 16,
        gap: 12,
    },
    symptomInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    diseaseNameLabel: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#6366F1',
        marginRight: 10,
        minWidth: 80,
    },
    symptomInput: {
        marginLeft: 12,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        width: 80,
        backgroundColor: '#F8FAFC',
        fontSize: 16,
        color: '#1F2937',
    },
    safeArea: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    header: {
        backgroundColor: "#6366F1",
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        position: "relative",
        overflow: "hidden",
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
    title: {
        fontSize: 32,
        fontWeight: "700",
        color: "#FFFFFF",
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: "rgba(255, 255, 255, 0.8)",
        textAlign: "center",
        fontWeight: "400",
    },
    keyboardView: {
        flex: 1,
        marginTop: -20,
    },
    scrollView: {
        flex: 1,
    },
    scrollContainer: {
        paddingBottom: 40,
    },
    formCard: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 20,
        borderRadius: 24,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 7,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#1F2937",
        marginBottom: 16,
    },
    inputContainer: {
        backgroundColor: "#F8FAFC",
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    inputContainerFocused: {
        borderColor: "#6366F1",
        backgroundColor: "#FFFFFF",
    },
    input: {
        paddingVertical: 16,
        paddingHorizontal: 16,
        fontSize: 16,
        color: "#1F2937",
        fontWeight: "500",
    },
    symptomsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginBottom: 16,
    },
    symptomItem: {
        flexDirection: "row",
        alignItems: "center",
        width: "48%",
        marginBottom: 16,
        padding: 12,
        backgroundColor: "#F8FAFC",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: "#D1D5DB",
        marginRight: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxChecked: {
        backgroundColor: "#6366F1",
        borderColor: "#6366F1",
    },
    symptomLabel: {
        fontSize: 14,
        color: "#374151",
        fontWeight: "500",
        flex: 1,
    },
    errorText: {
        color: "#EF4444",
        fontSize: 14,
        marginBottom: 12,
        textAlign: "center",
    },
    submitButton: {
        backgroundColor: "#6366F1",
        paddingVertical: 18,
        borderRadius: 16,
        marginTop: 16,
        shadowColor: "#6366F1",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
        marginBottom: 20,
    },
    submitButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
});
