import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AuthLayout = () => {
  return (
    <SafeAreaView className='flex-1' edges={[]}>
      <StatusBar barStyle={'light-content'} />
      <Stack screenOptions={{ headerShown: false }}></Stack>
    </SafeAreaView>
  );
};

export default AuthLayout;
