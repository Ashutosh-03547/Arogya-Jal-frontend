import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, KeyboardTypeOptions } from "react-native";
import { registerUser } from "../../utils/api";
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

export default function SignupScreen() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: '',
    aadhar: '',
    email: '',
    phone: '',
    birthdate: '',
    password: '',
    confirmPassword: '',
    gender: '',
    village: ''
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatBirthdate = useCallback((text: string) => {
   
    const cleaned = text.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{0,2})(\d{0,2})(\d{0,4})$/);
    if (match) {
      const formatted = [match[1], match[2], match[3]].filter(Boolean).join('/');
      return formatted;
    }
    return text;
  }, []);

  const handleSignup = async () => {
    if (!termsAccepted) {
      alert('Please accept the terms and conditions');
      return;
    }

    // Prepare data for backend
    const payload = {
      FirstName: formData.fullName.split(' ')[0] || '',
      middleName: formData.fullName.split(' ')[1] || '',
      lastName: formData.fullName.split(' ')[2] || '',
      AadhaarNumber: formData.aadhar,
      EmailId: formData.email,
      PhoneNumber: Number(formData.phone),
      DateOfBirth: formData.birthdate.split('/').reverse().join('-'), // Convert DD/MM/YYYY to YYYY-MM-DD
      Gender: formData.gender ? (formData.gender.charAt(0).toUpperCase() + formData.gender.slice(1)) : '',
      password: formData.password,
      Role: "COMMUNITY_USER",
      Address: {
        Village: formData.village,
        District: "",
        State: "",
        PinCode: "",
        Country: "India"
      }
    };

    try {
      const res = await registerUser(payload);
      if (res.success && res.token) {
        await AsyncStorage.setItem('jwtToken', res.token);
        alert(res.message || "Registration successful!");
        router.replace("/tabs/home");             
      } else {
        alert(res.message || "Registration failed");
      }
    } catch (err) {
      alert("Error connecting to server. Please try again.");
    }
  };

  type InputFieldProps = {
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    keyboardType?: KeyboardTypeOptions;
    secureTextEntry?: boolean;
    maxLength?: number;
    field: string;
  };
  const InputField = ({ placeholder, value, onChangeText, keyboardType, secureTextEntry, maxLength, field }: InputFieldProps) => (
    <View style={[
      styles.inputContainer,
      focusedField === field && styles.inputContainerFocused
    ]}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        maxLength={maxLength}
        onFocus={() => setFocusedField(field)}
        onBlur={() => setFocusedField(null)}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerDecoration} />
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join us and start your journey</Text>
      </View>

      <ScrollView
        style={styles.formContainer}
        contentContainerStyle={styles.formContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <View style={[
            styles.inputContainer,
            focusedField === 'fullName' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#9CA3AF"
              value={formData.fullName}
              onChangeText={(text) => handleInputChange('fullName', text)}
              onFocus={() => setFocusedField('fullName')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'village' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Village Name"
              placeholderTextColor="#9CA3AF"
              value={formData.village}
              onChangeText={(text) => handleInputChange('village', text)}
              onFocus={() => setFocusedField('village')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'aadhar' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Aadhar Number"
              placeholderTextColor="#9CA3AF"
              value={formData.aadhar}
              onChangeText={(text) => handleInputChange('aadhar', text.replace(/[^0-9]/g, ""))}
              keyboardType="numeric"
              maxLength={12}
              onFocus={() => setFocusedField('aadhar')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'email' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#9CA3AF"
              value={formData.email}
              onChangeText={(text) => handleInputChange('email', text.toLowerCase())}
              keyboardType="email-address"
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'phone' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor="#9CA3AF"
              value={formData.phone}
              onChangeText={(text) => handleInputChange('phone', text.replace(/[^0-9]/g, ""))}
              keyboardType="numeric"
              maxLength={10}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'birthdate' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Birth Date (DD/MM/YYYY)"
              placeholderTextColor="#9CA3AF"
              value={formData.birthdate}
              onChangeText={(text) => handleInputChange('birthdate', formatBirthdate(text))}
              keyboardType="numeric"
              maxLength={10}
              onFocus={() => setFocusedField('birthdate')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'password' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              value={formData.password}
              onChangeText={(text) => handleInputChange('password', text)}
              secureTextEntry
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>

          <View style={[
            styles.inputContainer,
            focusedField === 'confirmPassword' && styles.inputContainerFocused
          ]}>
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#9CA3AF"
              value={formData.confirmPassword}
              onChangeText={(text) => handleInputChange('confirmPassword', text)}
              secureTextEntry
              onFocus={() => setFocusedField('confirmPassword')}
              onBlur={() => setFocusedField(null)}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>

          <View style={[
            styles.pickerContainer,
            focusedField === 'gender' && styles.pickerContainerFocused
          ]}>
            <Picker
              selectedValue={formData.gender}
              onValueChange={(value) => handleInputChange('gender', value)}
              style={styles.picker}
              onFocus={() => setFocusedField('gender')}
              onBlur={() => setFocusedField(null)}
            >
              <Picker.Item label="Select Gender" value="" color="#9CA3AF" />
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
              <Picker.Item label="Others" value="others" />
            </Picker>
          </View>

          <TouchableOpacity
            style={styles.termsContainer}
            onPress={() => setTermsAccepted(!termsAccepted)}
          >
            <View style={[styles.checkbox, termsAccepted && styles.checkboxChecked]}>
              {termsAccepted && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <View style={styles.termsTextContainer}>
              <Text style={styles.termsText}>
                I agree to the{' '}
                <Text style={styles.link}>Terms & Conditions</Text>
                {' '}and{' '}
                <Text style={styles.link}>Privacy Policy</Text>
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.signupButton,
              !termsAccepted && styles.signupButtonDisabled
            ]}
            onPress={handleSignup}
            disabled={!termsAccepted}
          >
            <Text style={styles.signupButtonText}>Create Account</Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity style={styles.googleButton}>
            <Text style={styles.googleButtonText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginContainer}
            onPress={() => router.push("/auth/login")}
          >
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginLink}>Login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  formContainer: {
    flex: 1,
    marginTop: -20,
  },
  formContent: {
    paddingBottom: 40,
  },
  form: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  inputContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  inputContainerFocused: {
    borderColor: '#6366F1',
    backgroundColor: '#FFFFFF',
  },
  input: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  pickerContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  pickerContainerFocused: {
    borderColor: '#6366F1',
    backgroundColor: '#FFFFFF',
  },
  picker: {
    height: 54,
    color: '#1F2937',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 12,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#6366F1',
    borderColor: '#6366F1',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  termsTextContainer: {
    flex: 1,
  },
  termsText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  link: {
    color: '#6366F1',
    fontWeight: '600',
  },
  signupButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  signupButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  signupButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    marginBottom: 24,
  },
  googleButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  loginContainer: {
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    color: '#6366F1',
    fontWeight: '600',
  },
});