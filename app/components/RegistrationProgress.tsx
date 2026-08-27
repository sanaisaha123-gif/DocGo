import { View } from "react-native";

type Props = {
  step: number;
};

export default function RegistrationProgress({ step }: Props) {
  return (
    <View
      style={{
        flexDirection: "row",
        marginBottom: 25,
      }}
    >
      {[1, 2, 3].map((item) => (
        <View
          key={item}
          style={{
            flex: 1,
            height: 8,
            marginHorizontal: 3,
            borderRadius: 20,
            backgroundColor:
              item <= step ? "#E53935" : "#E0E0E0",
          }}
        />
      ))}
    </View>
  );
}