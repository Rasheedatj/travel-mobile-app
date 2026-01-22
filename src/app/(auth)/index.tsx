import ShadownButton from '@/src/components/auth/button';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

const Travel = () => {
  const router = useRouter();
  return (
    <View className='flex-1 relative'>
      <LinearGradient
        colors={['#A5E6FF', '#02A7E6']}
        style={{ flex: 1 }}
      ></LinearGradient>
      <ImageBackground
        source={require('../../../assets/images/Travel-Illustration-1.png')}
        style={styles.image}
        imageStyle={{
          objectFit: 'cover',
        }}
      >
        <ShadownButton
          onPress={() => router.push('/(auth)/onboarding-step-two')}
        />
      </ImageBackground>

      <View className='flex-1 justify-end w-3/4 pl-5 absolute top-[15%]'>
        <Text className='font-medium text-[#fff] text-[64px]'>
          Your next trip starts here!
        </Text>
        <Text className='font-medium text-[#fff] pt-1.5 w-11/12'>
          Explore flights, compare deals, and lock in your seat instantly.
        </Text>
      </View>
    </View>
  );
};

export default Travel;

const styles = StyleSheet.create({
  image: {
    flex: 2,
    justifyContent: 'flex-end',
    paddingBottom: 70,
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
