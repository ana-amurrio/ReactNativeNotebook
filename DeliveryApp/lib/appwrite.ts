import { Account, Avatars, Client, Databases, ID, Query } from "react-native-appwrite"
import { CreateUserPrams } from "../type";
import { SignInParams } from "../type";
import { ENDPOINT, APPWRITE_PROJECT_ID, DATABASEID, USERCOLLECTIONID  } from '@env';

console.log("DATABASEID: ", DATABASEID)
export const appwriteConfig = {
    endpoint: ENDPOINT!,
    projectId: APPWRITE_PROJECT_ID!,
    platform: "com.delivery.delivery",
    databaseId: DATABASEID,
    userCollectionId: USERCOLLECTIONID, 
}
//creates new user account, their session, stores in the DB new account
export const client = new Client();

//Initializes the Appwrite client
client
    .setEndpoint(appwriteConfig.endpoint) 
    .setProject(appwriteConfig.projectId) 
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client) //for login/registration
export const databases = new Databases(client) //for DB operations
export const avatars = new Avatars(client) //to generate user avatars

//register a new user, create a session, and store their profile in your database
export const createUser = async ({email, password, name}: CreateUserPrams) => {
    try {
        const newAccount = await account.create(ID.unique(), email, password, name)
        if (!newAccount){
            throw console.error();
        }
        //Logs the user in right after registering them
        await signIn({email, password});

        const avatarUrl = avatars.getInitialsURL(name) //Generates a profile image based on the user's initials
        
        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            { email, name, accountId: newAccount.$id, avatar: avatarUrl }
        )

    } catch (error) {
        console.log("error: ",error)
    }
}
export const signIn = async ({email, password}: SignInParams) => {
    try {
        const session = await account.createEmailPasswordSession(email, password)
    } catch (error) {
        console.log(error)
    }
}

export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get()
        if(!currentAccount){
            throw console.error();
        }
        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId, 
            appwriteConfig.userCollectionId, 
            [Query.equal('accountId', currentAccount.$id)]
        )
        if(!currentUser){
            throw console.error();
        }
        return currentUser.documents[0]
         
    } catch (error) {
        console.log(error)
    }
}