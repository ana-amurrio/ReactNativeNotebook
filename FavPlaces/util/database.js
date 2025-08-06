import { useEffect } from 'react';
import * as SQLite from 'expo-sqlite';
import { Alert } from 'react-native';
import { Place } from '../models/place';

// Shared database instance
let db;

export async function getDb() {
    if (!db) {
        db = await SQLite.openDatabaseAsync('places.db');
    }
    return db;
}

export function DatabaseInit() {
    useEffect(() => {
        async function setup() {
            try {
                const db = await getDb();

                // Create the table if it doesn't exist
                await db.execAsync(`
          CREATE TABLE IF NOT EXISTS places (
            id INTEGER PRIMARY KEY NOT NULL,
            title TEXT NOT NULL,
            imageUri TEXT NOT NULL,
            address TEXT NOT NULL,
            lat REAL NOT NULL,
            lng REAL NOT NULL
          );
        `);

            } catch (err) {
                console.error("Database error:", err);
            }
        }

        setup();
    }, []);

    return null;
}

export const insertPlace = async (place) => {
    try {
        const db = await getDb();
        await db.runAsync(
            `INSERT INTO places (title, imageUri, address, lat, lng)
       VALUES (?, ?, ?, ?, ?)`,
            [place.title, place.imageUri, place.address, place.location.lat, place.location.lng]
        );
    } catch (error) {
        console.error("Insert error:", error);
        Alert.alert('Error', 'Failed to insert place.');
    }
};

export const fetchPlaces = async () => {
    try {
        const db = await getDb();
        const result = await db.getAllAsync(`SELECT * FROM places`);
        console.log("All placesss:", result);
        const places = result.map(dp =>
            new Place(dp.title, dp.imageUri, { address: dp.address, lat: dp.lat, lng: dp.lng }, dp.id)
        );
        print("son: ", places)
        return places;
    } catch (error) {
        console.error("Fetch error:", error);
        Alert.alert('Error', 'Failed to get places.');
    }

}

export const fetchPlaceDetail = async (id) => {
    try {
        const db = await getDb();
        const result = await db.getAllAsync(`SELECT * FROM places WHERE id = ?`, [id]);
        console.log(result)
        return result[0];
    } catch (error) {
        console.error("Fetch id error:", error);
        Alert.alert('Error', 'Failed to get place with ID.');
    }
}
