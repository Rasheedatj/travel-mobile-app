import ChevronRight from '@/assets/icons/chevron-right';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface ButtonI {
  onPress?: () => void;
}

const ShadownButton = ({ onPress }: ButtonI) => {
  return (
    <Pressable className='mx-auto' onPress={onPress}>
      <LinearGradient colors={['#6D7083', '#445265']} style={styles.button}>
        <View className='flex-row items-center gap-2'>
          <Text className='text-[##F6F6F6] font-medium'>
            Bring on the adventure
          </Text>
          <ChevronRight />
        </View>
      </LinearGradient>
    </Pressable>
  );
};

export default ShadownButton;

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
