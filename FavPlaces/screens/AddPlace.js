import PlaceForm from "../components/Places/PlaceForm";
import { insertPlace } from "../util/database";

function AddPlace({navigation}){
    //add to DB and go back to main screen
    async function createPlaceHandler(place){
        await insertPlace(place)
        navigation.navigate('AllPlaces')
    }
    return (
        <PlaceForm onCreatePlace={createPlaceHandler}/>
    )
}
export default AddPlace;