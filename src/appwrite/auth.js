import conf from '../conf/conf.js';
import {Client, Account, ID} from "appwrite";


export class AuthService {
    constructor(){
        this.client = new Client();
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
    try {
        const userAccount = await this.account.create(
            ID.unique(),
            email,
            password,
            name
        );

        if (userAccount) {
            return await this.login({ email, password });
        }

        return userAccount;
    } catch (error) {
        throw error;
    }
}
    async login({ email, password }) {  
        console.log("Email:", email);
        console.log("Password:", password);
        return await this.account.createEmailPasswordSession(email, password);
    }
    
    async getCurrentUser(){
        try{
            return await this.account.get();
        }catch(error){
            console.log("Appwrite service :: getCurrentUser :: error", error);
        
        }

        return null;
    }

    async Logout (){
        try{
            return await this.account.deleteSessions();
        }catch(error){
            console.log("Apppwrite service :: logout :: error", error);
        }
    }
}

const authService = new AuthService();

export default authService;