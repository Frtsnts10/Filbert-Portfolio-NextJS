"use client";

import { useEffect, useRef } from "react";

export default function Tracker() {
  const hasTracked = useRef(false);

  useEffect(() => {
    // Prevent double-tracking in React Strict Mode during dev
    if (hasTracked.current) return;
    hasTracked.current = true;

    // Track visit
    const trackVisit = async () => {
      try {
        const { db } = await import("@/lib/firebase/config");
        const { doc, updateDoc, increment, setDoc, getDoc } = await import("firebase/firestore");
        
        const docRef = doc(db, "metrics", "visits");
        
        // Ensure document exists first
        const snapshot = await getDoc(docRef);
        if (!snapshot.exists()) {
          await setDoc(docRef, { count: 1 });
        } else {
          await updateDoc(docRef, { count: increment(1) });
        }
      } catch (error) {
        console.error("Analytics error:", error);
      }
    };

    trackVisit();
  }, []);

  return null; // Invisible component
}

// Helper to track generic clicks
export const trackClick = async (buttonName: string = "generic_click") => {
  try {
    const { db } = await import("@/lib/firebase/config");
    const { doc, updateDoc, increment, setDoc, getDoc } = await import("firebase/firestore");
    
    const docRef = doc(db, "metrics", "clicks");
    
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      await setDoc(docRef, { count: 1 });
    } else {
      await updateDoc(docRef, { count: increment(1) });
    }
  } catch (error) {
    console.error("Analytics error:", error);
  }
};
