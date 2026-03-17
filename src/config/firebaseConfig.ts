import admin from "firebase-admin";
import serviceAccount from './serviceAccountKey.json';
import { initializeApp, cert, ServiceAccount } from "firebase-admin/app";
import {getAuth, Auth} from 'firebase-admin/auth';
import {getFirestore, Firestore} from 'firebase-admin/firestore';


initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
});

const auth: Auth = getAuth();
const db: Firestore = getFirestore();

export {db, auth};