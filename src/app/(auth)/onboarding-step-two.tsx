import ShadownButton from '@/src/components/auth/button';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const OnbaordingStepTwo = () => {
  const router = useRouter();
  return (
    <>
      <StatusBar barStyle={'light-content'} />
      <View className='flex-1 relative'>
        <LinearGradient
          colors={['#FFFFFF', '#FFFFFF00']}
          style={styles.gradient}
        ></LinearGradient>
        <ImageBackground
          source={require('../../../assets/images/Airport-Travel-Illustration.png')}
          style={styles.image}
        >
          <View className='pl-5'>
            <Text className='font-medium text-[#fff] text-[64px]'>
              Fast flights. Better deals.
            </Text>
            <Text className='font-medium text-[#fff] pt-1.5 w-3/5'>
              Save time searching and get the best options tailored to you.
            </Text>
          </View>
          <ShadownButton onPress={() => router.push('/(auth)/sign-in')} />
        </ImageBackground>
      </View>
    </>
  );
};

export default OnbaordingStepTwo;

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    top: -70,
    right: 0,
    left: 0,
    height: 150,
    zIndex: 10,
  },
  image: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 90,
    paddingTop: 60,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 39,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#FFFFFF1A',
    boxShadow: 'inset 0px 0px 4.1px 4px #FFFFFF24',
  },
});
