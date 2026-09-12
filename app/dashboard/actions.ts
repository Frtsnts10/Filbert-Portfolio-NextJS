"use server";

// Server-side fetch functions
import { db } from "@/lib/firebase/config";
import { collection, getDocs, QueryDocumentSnapshot, DocumentData } from "firebase/firestore";

export interface Project {
  id: string | number;
  order_index?: number;
  name?: string;
  description?: string;
  url?: string;
  homepage?: string;
  language?: string;
  stars?: number;
  topics?: string[];
  updated?: string;
  source?: "github" | "dashboard";
  is_visible?: boolean;
  [key: string]: unknown;
}

export interface Section {
  id: string;
  is_visible?: boolean;
  [key: string]: unknown;
}

function mapDoc<T extends { id: string | number }>(doc: QueryDocumentSnapshot<DocumentData>): T {
  return { id: doc.id, ...doc.data() } as T;
}

export async function getProjects(): Promise<Project[]> {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return [];
  }

  try {
    // Sorted client-side (not via Firestore orderBy) because orderBy silently
    // excludes any doc missing the order_index field, which would drop
    // projects from the homepage.
    const snapshot = await getDocs(collection(db, "projects"));
    const projects = snapshot.docs.map((doc) => mapDoc<Project>(doc));
    return projects.sort(
      (a, b) => (a.order_index ?? Number.MAX_SAFE_INTEGER) - (b.order_index ?? Number.MAX_SAFE_INTEGER)
    );
  } catch (error) {
    console.error("Failed to fetch projects from Firebase", error);
    return [];
  }
}

export async function getSections(): Promise<Section[]> {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return [];
  }

  try {
    const snapshot = await getDocs(collection(db, "sections"));
    return snapshot.docs.map((doc) => mapDoc<Section>(doc));
  } catch (error) {
    console.error("Failed to fetch sections from Firebase", error);
    return [];
  }
}
