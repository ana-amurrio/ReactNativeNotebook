import { useEffect, useState } from "react";
import PlacesList from "../components/Places/PlacesList";
import { useIsFocused } from "@react-navigation/native";
import { fetchPlaces } from "../util/database";

function AllPlaces({ route }) {
    const [loadedPlaces, setLoadedPlaces] = useState([]);

    const isFocused = useIsFocused();

    useEffect(() => {
        if (isFocused) {
            const loadPlaces = async () => {
                const res = await fetchPlaces();
                console.log("bolivia: ", res);
                setLoadedPlaces(res);
            };
            res = loadPlaces(); 
        }
    }, [isFocused])
    return (
        <PlacesList places={loadedPlaces} />
    );
}

export default AllPlaces;