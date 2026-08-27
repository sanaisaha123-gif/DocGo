import { Text, View } from "react-native";

export default function AppointmentsScreen() {
  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Text style={{ fontSize:24, fontWeight:"bold" }}>
        My Appointments
      </Text>
    </View>
  );
}