import { Redirect, Stack } from 'expo-router';
import React from 'react';

const ProtectedLayout = () => {
  const isAuthenticated = false;

  if (!isAuthenticated) return <Redirect href={'/(auth)'} />;
  return <Stack />;
};

export default ProtectedLayout;
