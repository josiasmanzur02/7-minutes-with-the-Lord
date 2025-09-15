import Button from '@/components/Button';
import colors from '@/constants/colors';
import { quotes } from '@/constants/prayers';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();
  
  // Get a random quote
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back</Text>
        
        <View style={styles.formContainer}>
          <Button 
            title="Sign In" 
            onPress={() => router.push('/(auth)/sign-in')}
            testID="welcome-signin-button"
          />
          
          <Button 
            title="Create Account" 
            onPress={() => router.push('/(auth)/sign-up')}
            variant="outline"
            style={styles.createAccountButton}
            testID="welcome-signup-button"
          />
        </View>
      </View>
      
      <View style={styles.quoteContainer}>
        <Text style={styles.quoteText}>{randomQuote.text}</Text>
        {randomQuote.reference && (
          <Text style={styles.quoteReference}>— {randomQuote.reference}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  }, 
  formContainer: {
    width: '100%',
  },
  createAccountButton: {
    marginTop: 12,
  },
  quoteContainer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: colors.border,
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
});