import Button from '@/components/Button';
import Input from '@/components/Input';
import colors from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SignInScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await signIn(email, password);
      
      if (result.success) {
        router.replace('/(tabs)');
      } else {
        setError(result.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('An error occurred during sign in');
      console.error('Sign in error:', err);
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
            testID="signin-close-button"
          >
            <X size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Welcome Back</Text>
        </View>

      <View style={styles.formContainer}>
        <Input
          style={styles.inputField}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          isEmail
          testID="signin-email-input"
        />

        <Input
          style={styles.inputField}
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry 
          isPassword
          testID="signin-password-input"
        />

        <View style={styles.rememberContainer}>
          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => setRememberMe(!rememberMe)}
            testID="signin-remember-checkbox"
          >
            <View style={[
              styles.checkbox,
              rememberMe && styles.checkboxChecked
            ]} />
            <Text style={styles.rememberText}>Remember Me</Text>
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Button
          title="Sign In"
          onPress={handleSignIn}
          loading={isLoading}
          disabled={isLoading}
          testID="signin-button"
        />

        <View style={styles.forgotContainer}>
          <Text style={styles.forgotText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
            <Text style={styles.forgotLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          onPress={() => router.push('/(auth)/reset-password')}
          testID="signin-forgot-button"
        >
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quoteContainer}>
        <Text style={styles.quoteText}>
          But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.
        </Text>
        <Text style={styles.quoteReference}>— Isaiah 40:31</Text>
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
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  rememberText: {
    fontSize: 14,
    color: '#000',
  },
  errorText: {
    color: colors.error,
    marginBottom: 16,
    textAlign: 'center',
  },
  forgotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  forgotText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  forgotLink: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  forgotPassword: {
    fontSize: 14,
    color: colors.primary,
    textAlign: 'center',
    marginTop: 16,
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