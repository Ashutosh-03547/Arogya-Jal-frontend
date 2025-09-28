import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

const { width } = Dimensions.get('window');

export default function Reports() {
    type FormDataType = {
        name: string;
        age: string;
        gender: string;
        village: string;
        duration: string;
        severity: string;
    };
    type SymptomType = {
        diarrhea: boolean;
        vomiting: boolean;
        fever: boolean;
        jaundice: boolean;
        dehydration: boolean;
        stomachPain: boolean;
        bloodInStool: boolean;
    };
    type FieldType = keyof FormDataType;
    type SymptomKeyType = keyof SymptomType;

    const [formData, setFormData] = useState<FormDataType>({
        name: "",
        age: "",
        gender: "",
        village: "",
        duration: "",
        severity: ""
    });

    const [symptoms, setSymptoms] = useState<SymptomType>({
        diarrhea: false,
        vomiting: false,
        fever: false,
        jaundice: false,
        dehydration: false,
        stomachPain: false,
        bloodInStool: false,
    });

    const [focusedField, setFocusedField] = useState<FieldType | null>(null);

    const handleInputChange = useCallback((field: FieldType, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    }, []);

    const handleSymptomToggle = useCallback((symptom: SymptomKeyType) => {
        setSymptoms(prev => ({
            ...prev,
            [symptom]: !prev[symptom]
        }));
    }, []);

    const formatSymptomLabel = (key: SymptomKeyType) => {
        const labels: Record<SymptomKeyType, string> = {
            diarrhea: "Diarrhea",
            vomiting: "Vomiting",
            fever: "Fever",
            jaundice: "Jaundice",
            dehydration: "Dehydration",
            stomachPain: "Stomach Pain",
            bloodInStool: "Blood in Stool"
        };
        return labels[key] || key;
    };

    const handleSubmit = () => {
        const reportData = {
            ...formData,
            symptoms,
            date: new Date().toISOString(),
        };
        console.log("Submitted:", reportData);
        alert("Report Submitted ✅");
        // Reset form after submit
        setFormData({
            name: "",
            age: "",
            gender: "",
            village: "",
            duration: "",
            severity: ""
        });
        setSymptoms({
            diarrhea: false,
            vomiting: false,
            fever: false,
            jaundice: false,
            dehydration: false,
            stomachPain: false,
            bloodInStool: false,
        });
        setFocusedField(null);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <View style={styles.headerDecoration} />
                <Text style={styles.title}>Report Symptoms</Text>
                <Text style={styles.subtitle}>Help us track health conditions in your area</Text>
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
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Patient Information</Text>

                            <View style={[
                                styles.inputContainer,
                                focusedField === 'name' && styles.inputContainerFocused
                            ]}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Name / Initials (optional)"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.name}
                                    onChangeText={(text) => handleInputChange('name', text)}
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField(null)}
                                    autoCorrect={false}
                                />
                            </View>

                            <View style={styles.row}>
                                <View style={[
                                    styles.inputContainer,
                                    styles.halfWidth,
                                    focusedField === 'age' && styles.inputContainerFocused
                                ]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Age"
                                        placeholderTextColor="#9CA3AF"
                                        keyboardType="numeric"
                                        value={formData.age}
                                        onChangeText={(text) => handleInputChange('age', text)}
                                        onFocus={() => setFocusedField('age')}
                                        onBlur={() => setFocusedField(null)}
                                        autoCorrect={false}
                                    />
                                </View>

                                <View style={[
                                    styles.inputContainer,
                                    styles.halfWidth,
                                    focusedField === 'gender' && styles.inputContainerFocused
                                ]}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Gender"
                                        placeholderTextColor="#9CA3AF"
                                        value={formData.gender}
                                        onChangeText={(text) => handleInputChange('gender', text)}
                                        onFocus={() => setFocusedField('gender')}
                                        onBlur={() => setFocusedField(null)}
                                        autoCorrect={false}
                                    />
                                </View>
                            </View>

                            <View style={[
                                styles.inputContainer,
                                styles.locationContainer,
                                focusedField === 'village' && styles.inputContainerFocused
                            ]}>
                                <TextInput
                                    style={[styles.input, styles.locationInput]}
                                    placeholder="Village / Location"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.village}
                                    onChangeText={(text) => handleInputChange('village', text)}
                                    onFocus={() => setFocusedField('village')}
                                    onBlur={() => setFocusedField(null)}
                                    autoCorrect={false}
                                />
                                <Ionicons name="location-outline" size={20} color="#6B7280" />
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Select Symptoms</Text>
                            <View style={styles.symptomsContainer}>
                                {Object.keys(symptoms).map((key) => (
                                    <TouchableOpacity
                                        key={key}
                                        style={styles.symptomItem}
                                        onPress={() => handleSymptomToggle(key as SymptomKeyType)}
                                    >
                                        <View style={[
                                            styles.checkbox,
                                            symptoms[key as SymptomKeyType] && styles.checkboxChecked
                                        ]}>
                                            {symptoms[key as SymptomKeyType] && (
                                                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                                            )}
                                        </View>
                                        <Text style={styles.symptomLabel}>
                                            {formatSymptomLabel(key as SymptomKeyType)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Additional Details</Text>

                            <View style={[
                                styles.inputContainer,
                                focusedField === 'duration' && styles.inputContainerFocused
                            ]}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Duration (Today / 1-2 days / 3+ days)"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.duration}
                                    onChangeText={(text) => handleInputChange('duration', text)}
                                    onFocus={() => setFocusedField('duration')}
                                    onBlur={() => setFocusedField(null)}
                                    autoCorrect={false}
                                />
                            </View>

                            <View style={[
                                styles.inputContainer,
                                focusedField === 'severity' && styles.inputContainerFocused
                            ]}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Severity (Mild / Moderate / Severe)"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.severity}
                                    onChangeText={(text) => handleInputChange('severity', text)}
                                    onFocus={() => setFocusedField('severity')}
                                    onBlur={() => setFocusedField(null)}
                                    autoCorrect={false}
                                />
                            </View>
                        </View>

                        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                            <Text style={styles.submitButtonText}>Submit Report</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        backgroundColor: '#6366F1',
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        position: 'relative',
        overflow: 'hidden',
    },
    headerDecoration: {
        position: 'absolute',
        top: -50,
        right: -50,
        width: 150,
        height: 150,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 75,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        fontWeight: '400',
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
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        borderRadius: 24,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 7,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    inputContainer: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    inputContainerFocused: {
        borderColor: '#6366F1',
        backgroundColor: '#FFFFFF',
    },
    input: {
        paddingVertical: 16,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#1F2937',
        fontWeight: '500',
    },
    halfWidth: {
        width: '47%',
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 16,
    },
    locationInput: {
        flex: 1,
        paddingRight: 0,
    },
    symptomsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    symptomItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '48%',
        marginBottom: 16,
        padding: 12,
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#D1D5DB',
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#6366F1',
        borderColor: '#6366F1',
    },
    symptomLabel: {
        fontSize: 14,
        color: '#374151',
        fontWeight: '500',
        flex: 1,
    },
    submitButton: {
        backgroundColor: '#6366F1',
        paddingVertical: 18,
        borderRadius: 16,
        marginTop: 16,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
        marginBottom: 50,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
});