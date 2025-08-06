import { View, StyleSheet, Alert, Text, Image } from "react-native";
import OutlinedButton from "../UI/OutlinedButton";
import { Colors } from "../../constants/colors";
import { useEffect, useState } from "react";
import { getCurrentPositionAsync, useForegroundPermissions, PermissionStatus } from 'expo-location';
import { getAddress, getMapPreview } from "../../util/location";
import { useIsFocused, useNavigation, useRoute } from "@react-navigation/native";

function LocationPicker({ onPickLocation }) {
    const [locationPermissionInformation, requestPermission] = useForegroundPermissions();
    const [pickedLocation, setPickedLocation] = useState();
    const navigation = useNavigation()
    const route = useRoute()
    const isFocused = useIsFocused()

    const mapPickedLocation = route.params && {
        lat: route.params.pickedLat,
        lng: route.params.pickedLng
    };

    useEffect(() => {
        if (isFocused && route.params) {
            const mapPickedLocation = {
                lat: route.params.pickedLat,
                lng: route.params.pickedLng
            };
            setPickedLocation(mapPickedLocation)
        }
    }, [route, isFocused])

    useEffect(() => {
        console.log("inside")
        async function handleLocation(){
            if (pickedLocation){
                const address = await getAddress(pickedLocation.lat, pickedLocation.lng)
                console.log("ney: ", address)
            onPickLocation({...pickedLocation, address: address})
            }
        }
        
        handleLocation();
        //onPickLocation needs to be in the dependency array because it's used inside the effect
    }, [pickedLocation, onPickLocation]) 
    //onPickLocation can cause an inf. loop w/o useCallback in parent comp(PlaceForm) as it will run if onPickLocation changes
    //when the parent is rendered it creates a new onPickLocation, which it sends to this component.
    //when user inputs a location, it runs on parent (PlaceForm) 
    //PlaceForm re-renders -> generates the loop (more details below)

    async function verifyPermissions() {
        if (locationPermissionInformation?.status === PermissionStatus.UNDETERMINED) {
            const permissionResponse = await requestPermission();
            return permissionResponse.granted;
        }

        if (locationPermissionInformation?.status === PermissionStatus.DENIED) {
            Alert.alert(
                'Insufficient Permissions!',
                'You need to grant location permissions to use this app.'
            );
            return false;
        }

        return true;
    }

    async function getLocationHandler() {
        const hasPermission = await verifyPermissions();

        if (!hasPermission) {
            return;
        }

        const location = await getCurrentPositionAsync();
        setPickedLocation({
            lat: location.coords.latitude,
            lng: location.coords.longitude
        });
    }

    function pickOnMapHanlder() {
        navigation.navigate('Map')
    }

    let locationPreview = <Text>No location picked yet</Text>;

    if (pickedLocation) {
        const uri = getMapPreview(pickedLocation.lat, pickedLocation.lng)
        locationPreview = (
            <Image
                style={styles.image}
                source={{
                    uri: uri,
                }}
            />
        );
    }

    return (
        <View>
            <View style={styles.mapPreview}>
                {locationPreview}
            </View>
            <View style={styles.actions}>
                <OutlinedButton icon="location" onPress={getLocationHandler}>
                    Locate User
                </OutlinedButton>
                <OutlinedButton icon="map" onPress={pickOnMapHanlder}>
                    Pick on Map
                </OutlinedButton>
            </View>
        </View>
    );
}

export default LocationPicker;

const styles = StyleSheet.create({
    mapPreview: {
        width: '100%',
        height: 200,
        marginVertical: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary100,
        borderRadius: 4,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
});

/*
When navigating back to this screen (e.g., from the Map screen) with updated route.params, 
React Navigation does not automatically re-render
With useIsFocused() we can detect when the screen becomes active again, and trigger a re-render
or effect manually to respond to updated navigation parameters
*/

/*
PlaceForm renders

New pickLocationHandler function is created

LocationPicker receives a new onPickLocation

Its useEffect re-runs (because onPickLocation is in the dependency array)

onPickLocation(pickedLocation) runs

Which calls setPickedLocation(location) in PlaceForm

PlaceForm re-renders

Steps 1–7 repeat endlessly 🔁
*/