import Button from '@/components/Button';
import Input from '@/components/Input';
import colors from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignUp = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await signUp(name, email, password);
      
      if (result.success) {
        router.replace('/(tabs)');
      } else {
        setError(result.error || 'Failed to create account');
      }
    } catch (err) {
      setError('An error occurred during sign up');
      console.error('Sign up error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => router.back()}
            style={styles.closeButton}
            testID="signup-close-button"
          >
            <X size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Create Your Account</Text>
        </View>

      <View style={styles.formContainer}>
        <Input
          style={styles.inputField}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          autoCapitalize="words"
          isName
          testID="signup-name-input"
        />

        <Input
          style={styles.inputField}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          isEmail
          testID="signup-email-input"
        />

        <Input
          style={styles.inputField}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          isPassword
          testID="signup-password-input"
        />

        <Input
          style={styles.inputField}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Confirm your password"
          secureTextEntry
          isPassword
          testID="signup-confirm-password-input"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Button
          title="Create Account"
          onPress={handleSignUp}
          loading={isLoading}
          disabled={isLoading}
          testID="signup-button"
        />

        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/sign-in')}>
            <Text style={styles.signInLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.quoteContainer}>
        <Text style={styles.quoteText}>
          He who began in you a good work will complete it.
        </Text>
        <Text style={styles.quoteReference}>— Philippians 1:6</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
    position: 'relative',
    marginBottom: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    left: 24,
    zIndex: 10,
    padding: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 40,
    textAlign: 'center',
  },
  formContainer: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  errorText: {
    color: colors.error,
    marginBottom: 16,
    textAlign: 'center',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  signInText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  signInLink: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  quoteContainer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: 40,
  },
  quoteText: {
    fontSize: 16,
    lineHeight: 24,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 8,
  },
  quoteReference: {
    fontSize: 14,
    textAlign: 'center',
    color: '#8E8E93',
  },
  inputField: {
    height: 40,
    marginBottom: 40,
  },
});