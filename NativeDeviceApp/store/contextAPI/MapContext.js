import { createContext, useState } from "react";
import { Place } from "../../models/place";

export const MapContext = createContext({
  selectedLocation: {},
  places: [],
  setSelectedLocation: () => {},
  addPlace: (title, image, address, location) => {},
});

export default function MapContextProvider({ children }) {
  const [selectedLocation, setSelectedLocation] = useState();
  const [places, setPlaces] = useState([]);

  function addPlace(title, image, address, location) {
    setPlaces((currentPlace) => [
      ...currentPlace,
      new Place(title, image, address, location),
    ]);
  }

  const value = {
    selectedLocation: selectedLocation,
    setSelectedLocation: setSelectedLocation,
    places: places,
    addPlace: addPlace,
  };
  console.log("CONTEXT: ", selectedLocation);
  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
}
