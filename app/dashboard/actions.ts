"use server";

import { db } from "@/lib/firebase/config";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

export async function getProjects() {
    // If we're missing env variables, don't attempt the fetch
    if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      return [];
    }

    try {
      const q = query(collection(db, "projects"), orderBy("order_index", "asc"));
      const snapshot = await getDocs(q);
      
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return snapshot.docs.map((doc: any) => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error("Failed to fetch projects from Firebase", error);
      return [];
    }
}

export async function getSections() {
    if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      return [];
    }

    try {
      const snapshot = await getDocs(collection(db, "sections"));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return snapshot.docs.map((doc: any) => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error("Failed to fetch sections from Firebase", error);
      return [];
    }
}
