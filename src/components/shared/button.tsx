import React from 'react';
import { Pressable, Text, View } from 'react-native';

export interface ButtonI {
  children: React.ReactNode;
  mode?: 'outline' | 'filled';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  onPress?: () => void;
  style?: any;
}

const Button = ({
  children,
  mode = 'filled',
  icon,
  iconPosition = 'left',
  onPress,
  style,
}: ButtonI) => {
  return (
    <Pressable
      onPress={onPress}
      className={`py-4 border-[0.5px] w-full flex items-center rounded-full ${mode === 'filled' ? 'bg-primary-500 border-primary-700' : 'bg-primary-200 border-gray-200'}`}
      style={style}
    >
      <View className='flex-row items-center gap-3'>
        {icon && iconPosition === 'left' && icon}
        <Text
          className={`${mode === 'filled' ? 'text-white' : 'text-black'} font-medium text-base`}
        >
          {children}
        </Text>
        {icon && iconPosition === 'right' && icon}
      </View>
    </Pressable>
  );
};

export default Button;
