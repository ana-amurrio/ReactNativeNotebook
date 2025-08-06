import MapView, { Marker } from 'react-native-maps'
import { StyleSheet } from 'react-native';
import { useCallback, useLayoutEffect, useState } from 'react';
import { Alert } from 'react-native';
import IconButton from '../components/UI/IconButton';
function Map({ navigation, route }) {
    const initialLocation = route.params && {
        lat: route.params.initialLat,
        lng: route.params.initialLng
    }
    const [selectedLocation, setSelectedLocation] = useState(initialLocation)
    const region = {
        latitude: initialLocation? initialLocation.lat : 37.78,
        longitude: initialLocation? initialLocation.lng : -122.43,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    };

    function selectLocationHandler(event) {
        if(initialLocation){
            return;
        }
        const lat = event.nativeEvent.coordinate.latitude
        const lng = event.nativeEvent.coordinate.longitude
        setSelectedLocation({ lat: lat, lng: lng })
    }

    const savePickedLocationHandler = useCallback(() => {
        if (!selectedLocation) {
            Alert.alert('No location picked', 'You must select a location to continue');
            return;
        };
        navigation.navigate('AddPlace', { pickedLat: selectedLocation.lat, pickedLng: selectedLocation.lng })
    }, [navigation, selectedLocation])

    useLayoutEffect(() => {
        if (initialLocation){
            return;
        }
        navigation.setOptions({
            headerRight: ({ tintColor }) => <IconButton icon={"save"} size={24} color={tintColor} onPress={savePickedLocationHandler} />
        })
    }, [navigation, savePickedLocationHandler, initialLocation])

    return (
        //show map, on press get coord., and save
        <MapView style={styles.map} initialRegion={region} onPress={selectLocationHandler}>
            {selectedLocation && <Marker coordinate={{
                latitude: selectedLocation.lat,
                longitude: selectedLocation.lng
            }} />}
        </MapView>
    );
}

export default Map;

const styles = StyleSheet.create({
    map: {
        flex: 1
    }
})

/*
There could be an infinite loop: 
On every render, savePickedLocationHandler is re-created, causing useLayoutEffect to run again, then useLayoutEffect causes a state update (loop)
*/