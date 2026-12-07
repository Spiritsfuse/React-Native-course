import { Alert, Platform } from 'react-native';

// React Native's Alert.alert does nothing on web, so fall back to the browser alert there.
export function showAlert(title: string, message: string) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
}
