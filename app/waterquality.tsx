import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get('window');

export default function WaterQualityScreen() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    turbidity: "",
    ph: "",
    chlorine: "",
    bacteria: ""
  });

  const [status, setStatus] = useState("Unknown");
  const [readings, setReadings] = useState([]);
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const checkSafety = (turb, phVal, chl, bact) => {
    if (turb > 5 || phVal < 6.5 || phVal > 8.5 || chl < 0.2 || bact > 0) {
      setStatus("Unsafe");
    } else {
      setStatus("Safe");
    }
  };

  const handleSubmit = () => {
    if (!formData.turbidity || !formData.ph || !formData.chlorine || !formData.bacteria) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const data = {
      turbidity: parseFloat(formData.turbidity),
      ph: parseFloat(formData.ph),
      chlorine: parseFloat(formData.chlorine),
      bacteria: parseInt(formData.bacteria),
      timestamp: new Date().toLocaleString(),
    };

    setReadings([data, ...readings]);
    checkSafety(data.turbidity, data.ph, data.chlorine, data.bacteria);

    setFormData({
      turbidity: "",
      ph: "",
      chlorine: "",
      bacteria: ""
    });
  };

  const handleSensorFetch = () => {
    const simulated = {
      turbidity: parseFloat((Math.random() * 10).toFixed(2)),
      ph: parseFloat((6 + Math.random() * 3).toFixed(2)),
      chlorine: parseFloat((Math.random()).toFixed(2)),
      bacteria: Math.round(Math.random()),
      timestamp: new Date().toLocaleString(),
    };

    setReadings([simulated, ...readings]);
    checkSafety(simulated.turbidity, simulated.ph, simulated.chlorine, simulated.bacteria);
  };

  const getStatusColor = () => {
    switch(status) {
      case "Safe": return "#10B981";
      case "Unsafe": return "#EF4444";
      default: return "#6B7280";
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerDecoration} />
        <Text style={styles.title}>Water Quality</Text>
        <Text style={styles.subtitle}>Monitor and test water safety</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {status === "Unsafe" && (
          <View style={styles.alertCard}>
            <Ionicons name="warning" size={24} color="#FFFFFF" />
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Water Safety Alert</Text>
              <Text style={styles.alertText}>Water quality is unsafe for consumption</Text>
            </View>
          </View>
        )}

        <View style={styles.statusCard}>
          <View style={[styles.statusIndicator, { backgroundColor: getStatusColor() }]}>
            <Ionicons 
              name={status === "Safe" ? "checkmark-circle" : status === "Unsafe" ? "warning" : "help-circle"} 
              size={32} 
              color="#FFFFFF" 
            />
          </View>
          <Text style={styles.statusTitle}>Current Status</Text>
          <Text style={[styles.statusText, { color: getStatusColor() }]}>{status}</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Manual Testing</Text>
          
          <View style={styles.inputRow}>
            <View style={[
              styles.inputContainer,
              styles.halfWidth,
              focusedField === 'turbidity' && styles.inputContainerFocused
            ]}>
              <TextInput
                style={styles.input}
                placeholder="Turbidity (NTU)"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={formData.turbidity}
                onChangeText={(text) => handleInputChange('turbidity', text)}
                onFocus={() => setFocusedField('turbidity')}
                onBlur={() => setFocusedField(null)}
                autoCorrect={false}
              />
            </View>

            <View style={[
              styles.inputContainer,
              styles.halfWidth,
              focusedField === 'ph' && styles.inputContainerFocused
            ]}>
              <TextInput
                style={styles.input}
                placeholder="pH Level"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={formData.ph}
                onChangeText={(text) => handleInputChange('ph', text)}
                onFocus={() => setFocusedField('ph')}
                onBlur={() => setFocusedField(null)}
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={[
              styles.inputContainer,
              styles.halfWidth,
              focusedField === 'chlorine' && styles.inputContainerFocused
            ]}>
              <TextInput
                style={styles.input}
                placeholder="Chlorine (mg/L)"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={formData.chlorine}
                onChangeText={(text) => handleInputChange('chlorine', text)}
                onFocus={() => setFocusedField('chlorine')}
                onBlur={() => setFocusedField(null)}
                autoCorrect={false}
              />
            </View>

            <View style={[
              styles.inputContainer,
              styles.halfWidth,
              focusedField === 'bacteria' && styles.inputContainerFocused
            ]}>
              <TextInput
                style={styles.input}
                placeholder="Bacteria Count"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={formData.bacteria}
                onChangeText={(text) => handleInputChange('bacteria', text)}
                onFocus={() => setFocusedField('bacteria')}
                onBlur={() => setFocusedField(null)}
                autoCorrect={false}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit Test Results</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.sensorButton} onPress={handleSensorFetch}>
          <Ionicons name="wifi" size={20} color="#FFFFFF" />
          <Text style={styles.sensorButtonText}>Fetch IoT Sensor Data</Text>
        </TouchableOpacity>

        {readings.length > 0 && (
          <View style={styles.historyCard}>
            <Text style={styles.sectionTitle}>Recent Readings</Text>
            {readings.slice(0, 5).map((reading, index) => (
              <View key={index} style={styles.historyItem}>
                <View style={styles.historyHeader}>
                  <Ionicons name="time-outline" size={16} color="#6B7280" />
                  <Text style={styles.historyTime}>{reading.timestamp}</Text>
                </View>
                <View style={styles.historyData}>
                  <View style={styles.dataItem}>
                    <Text style={styles.dataLabel}>Turbidity</Text>
                    <Text style={styles.dataValue}>{reading.turbidity} NTU</Text>
                  </View>
                  <View style={styles.dataItem}>
                    <Text style={styles.dataLabel}>pH</Text>
                    <Text style={styles.dataValue}>{reading.ph}</Text>
                  </View>
                  <View style={styles.dataItem}>
                    <Text style={styles.dataLabel}>Chlorine</Text>
                    <Text style={styles.dataValue}>{reading.chlorine} mg/L</Text>
                  </View>
                  <View style={styles.dataItem}>
                    <Text style={styles.dataLabel}>Bacteria</Text>
                    <Text style={styles.dataValue}>{reading.bacteria}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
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
  backButton: {
    position: 'absolute',
    top: 60,
    left: 24,
    zIndex: 10,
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
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontWeight: '400',
  },
  scrollView: {
    flex: 1,
    marginTop: -20,
  },
  scrollContainer: {
    paddingBottom: 40,
    paddingHorizontal: 24,
  },
  alertCard: {
    backgroundColor: '#EF4444',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  alertContent: {
    marginLeft: 16,
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  alertText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  statusIndicator: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  statusTitle: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 24,
    fontWeight: '700',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  inputContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  inputContainerFocused: {
    borderColor: '#6366F1',
    backgroundColor: '#FFFFFF',
  },
  input: {
    paddingVertical: 16,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  halfWidth: {
    width: '47%',
  },
  submitButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    borderRadius: 16,
    marginTop: 8,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  sensorButton: {
    backgroundColor: '#10B981',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  sensorButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  historyItem: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#F8FAFC',
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyTime: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginLeft: 8,
  },
  historyData: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dataItem: {
    width: '48%',
    marginBottom: 8,
  },
  dataLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
    marginBottom: 2,
  },
  dataValue: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
});