import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder,
}: Props) {
    const [search, setSearch] = useState("");
  return (
    <View
      style={{
        flexDirection: "row",
        marginTop: 20,
        marginBottom: 20,
      }}
    >
      <TextInput
        placeholder={placeholder || "Search Doctor, Disease..."}
        value={value}
        onChangeText={onChangeText}
        style={{
          flex: 1,
          backgroundColor: "white",
          borderRadius: 12,
          padding: 15,
          fontSize: 16,
        }}
      />

      <TouchableOpacity
        style={{
          width: 55,
          marginLeft: 10,
          backgroundColor: "#ffffff",
          borderRadius: 12,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 24,
          }}
        >
          🎤
        </Text>
      </TouchableOpacity>
    </View>
  );
}