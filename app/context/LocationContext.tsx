import { createContext, useContext, useState } from "react";

type LocationContextType = {
  latitude: number | null;
  longitude: number | null;

  setLatitude: (lat: number) => void;
  setLongitude: (lng: number) => void;
};

const LocationContext = createContext<LocationContextType>({
  latitude: null,
  longitude: null,
  setLatitude: () => {},
  setLongitude: () => {},
});

export function LocationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  return (
    <LocationContext.Provider
      value={{
        latitude,
        longitude,
        setLatitude,
        setLongitude,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}