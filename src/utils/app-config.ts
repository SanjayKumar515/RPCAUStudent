import { Platform } from 'react-native';

export const AppConfig = {
  appName: 'RPCAU_Student',
  enableScanModalView: Platform.OS == 'ios',
  defaultTheme: 'Light', // Light,Dark
  enableLogs: __DEV__ ? true : false,
  otpResendTimer: 30, //seconds
  enableTabLabel: true, // Bottom tab labels
  isProd: true,
  apiTimeout: 30 * 1000, // 30 seconds
};
