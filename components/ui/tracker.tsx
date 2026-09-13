"use client";

import { useEffect, useRef } from "react";

// UTC calendar-day key so the daily bucket doesn't depend on each visitor's
// local timezone (e.g. "2026-09-13").
function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

// Bumps a single field (`visits` or `clicks`) in today's dailyMetrics doc,
// creating it with both fields present if it doesn't exist yet — see
// firestore.rules, which relies on every create writing both fields.
async function bumpDailyMetric(field: "visits" | "clicks") {
  const { db } = await import("@/lib/firebase/config");
  const { doc, updateDoc, increment, setDoc, getDoc } = await import("firebase/firestore");

  const dailyRef = doc(db, "dailyMetrics", todayKey());
  const snapshot = await getDoc(dailyRef);
  if (!snapshot.exists()) {
    await setDoc(dailyRef, { visits: field === "visits" ? 1 : 0, clicks: field === "clicks" ? 1 : 0 });
  } else {
    await updateDoc(dailyRef, { [field]: increment(1) });
  }
}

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

        await bumpDailyMetric("visits");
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

    await bumpDailyMetric("clicks");
  } catch (error) {
    console.error("Analytics error:", error);
  }
};
