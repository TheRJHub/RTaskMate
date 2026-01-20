import { ViewStyle, TextStyle } from 'react-native';

export type ThemeType = {
  bg: ViewStyle;
  card: ViewStyle;
  text: TextStyle;
};

export const darkTheme: ThemeType = {
  bg: { backgroundColor: '#121212' },
  card: { backgroundColor: '#1E1E1E' },
  text: { color: '#fff' },
};

export const lightTheme: ThemeType = {
  bg: { backgroundColor: '#F5F5F5' },
  card: { backgroundColor: '#fff' },
  text: { color: '#000' },
};
