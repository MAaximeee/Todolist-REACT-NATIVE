import { StatusBar } from 'expo-status-bar';
import {Text, View } from 'react-native';
import Todolist from './src/components/Todolist';

export default function App() {
  return (
    <View>
      <Todolist />
    </View>
  );
}


