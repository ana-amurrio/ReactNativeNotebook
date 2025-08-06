export class Place{
    constructor(title, imageUri, location, id){
        this.title = title;
        this.imageUri = imageUri,
        this.address = location.address, 
        this.location = {lat: location.lat, lng: location.lng} //{lat: 0.0110, lng:0.0110}
        this.id = id;
    }
}