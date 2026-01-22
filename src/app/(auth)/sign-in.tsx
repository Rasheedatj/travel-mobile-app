import Apple from '@/assets/icons/apple';
import ChevronRight from '@/assets/icons/chevron-right';
import Google from '@/assets/icons/google';
import Button from '@/src/components/shared/button';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
const SignIn = () => {
  return (
    <>
      <StatusBar barStyle={'light-content'} />
      <View className='bg-white flex-1'>
        <View>
          <Image
            source={require('../../../assets/images/travel-illustration-3.png')}
            className='object-cover w-full '
          />
        </View>

        <View className='p-3 pt-14'>
          <View>
            <Text className='text-2xl font-medium leading-8'>
              Ready to fly? Sign up
            </Text>
            <Text className='text-[#787878] pt-1 leading-5 w-4/5'>
              Sign up to unlock quick bookings, price alerts, and smooth
              checkouts.
            </Text>
          </View>

          <View className='mt-10'>
            <Pressable>
              <LinearGradient
                colors={['#6D7083', '#445265']}
                style={styles.button}
              >
                <View className='flex-row items-center justify-center gap-2'>
                  <Text className='text-[##F6F6F6] font-medium'>
                    Bring on the adventure
                  </Text>
                  <ChevronRight />
                </View>
              </LinearGradient>
            </Pressable>

            <View className='flex-row my-10 items-center gap-2.5'>
              <View className='h-[1px] bg-[#0000001C] flex-1'></View>
              <Text className='text-[#888888] text-sm'>Or continue with</Text>
              <View className='h-[1px] bg-[#0000001C] flex-1'></View>
            </View>

            <View className='gap-5 w-full px-4'>
              <Button
                style={{
                  backgroundColor: '#FAFAFA',
                  borderWidth: 1,
                  borderColor: '#EFEFEF',
                }}
                mode='outline'
                icon={<Apple color='#000' />}
              >
                Continue with Apple
              </Button>
              <Button
                style={{
                  backgroundColor: '#FAFAFA',
                  borderWidth: 1,
                  borderColor: '#EFEFEF',
                }}
                mode='outline'
                icon={<Google />}
              >
                Continue with Google
              </Button>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 39,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#FFFFFF1A',
    boxShadow: 'inset 0px 0px 4.1px 4px #FFFFFF24',
  },
});
