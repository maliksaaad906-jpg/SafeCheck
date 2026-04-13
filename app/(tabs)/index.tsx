import { useRouter } from "expo-router";
import { Button, StyleSheet } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <Button title= 'CHECK IN' onPress={()=> router.navigate('/(tabs)/SetCheckInScreen')} />
 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", 
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
  },
});