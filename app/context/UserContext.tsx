import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";


export type UserData = {
  name: string;
  age: string;
  gender: string;
  phone: string;

  roles: string[];
  currentRole: string;
};

type UserContextType = {
  user: UserData;
  setUser: React.Dispatch<React.SetStateAction<UserData>>;
};

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<UserData>({
    name: "",
    age: "",
    gender: "",
    phone: "",

    roles: ["patient"],
    currentRole: "patient",
  });
  useEffect(() => {
      async function loadUser() {
        const savedUser = await AsyncStorage.getItem("docgo-user");
        console.log("Loaded:", savedUser);

        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      }

      loadUser();
    }, []);

    useEffect(() => {
      async function saveUser() {
        console.log("Saving:", user);
        await AsyncStorage.setItem(
          "docgo-user",
          JSON.stringify(user)
        );
      }

      saveUser();
    }, [user]);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return context;
}