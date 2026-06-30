/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { HotelData, RoomStatusMap } from "./types";
import ClientView from "./components/ClientView";
import AdminView from "./components/AdminView";

const ROOM_TYPES_DEF = [
  { key: "classic", prefix: "1" },
  { key: "deluxe", prefix: "2" },
  { key: "junior", prefix: "3" },
  { key: "presidential", prefix: "4" }
];

function buildDefaultRoomStatus(): RoomStatusMap {
  const status: RoomStatusMap = {};
  ROOM_TYPES_DEF.forEach(t => {
    for (let i = 1; i <= 10; i++) {
      status[`${t.prefix}0${i}`] = "available";
    }
  });
  return status;
}

const getDefaultHotelData = (): HotelData => ({
  hotel_status: "open",
  rooms: {
    classic: { total: 10, booked: 0 },
    deluxe: { total: 10, booked: 0 },
    junior: { total: 10, booked: 0 },
    presidential: { total: 10, booked: 0 }
  },
  roomStatus: buildDefaultRoomStatus(),
  bookings: [],
  revenue: { total: 0, today: 0, lastDate: "" },
  visits: { total: 0, today: 0, yesterday: 0, week: 0, bestDay: "—", lastDate: "" }
});

export default function App() {
  const [hotelData, setHotelData] = useState<HotelData>(() => {
    try {
      const stored = localStorage.getItem("hotelData");
      if (stored) {
        const parsed = JSON.parse(stored) as HotelData;
        const defaults = getDefaultHotelData();
        
        // Ensure every single field is present and fully structured to prevent runtime crashes
        const merged: HotelData = {
          hotel_status: parsed.hotel_status || defaults.hotel_status,
          rooms: {
            classic: { ...defaults.rooms.classic, ...(parsed.rooms?.classic || {}) },
            deluxe: { ...defaults.rooms.deluxe, ...(parsed.rooms?.deluxe || {}) },
            junior: { ...defaults.rooms.junior, ...(parsed.rooms?.junior || {}) },
            presidential: { ...defaults.rooms.presidential, ...(parsed.rooms?.presidential || {}) }
          },
          roomStatus: { ...defaults.roomStatus, ...(parsed.roomStatus || {}) },
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : defaults.bookings,
          revenue: { ...defaults.revenue, ...(parsed.revenue || {}) },
          visits: { ...defaults.visits, ...(parsed.visits || {}) }
        };
        return merged;
      }
    } catch (e) {
      console.error("Failed to parse stored hotel data", e);
    }
    return getDefaultHotelData();
  });

  const [view, setView] = useState<"client" | "admin">("client");

  // Custom Toast State
  const [toast, setToast] = useState<{ text: string; icon: string; show: boolean }>({
    text: "",
    icon: "✅",
    show: false
  });

  // Load and listen to window.location.hash for routing
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#admin") {
        setView("admin");
      } else {
        setView("client");
      }
    };

    handleHashChange(); // Check initially
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Update hash when view state changes
  const changeView = (newView: "client" | "admin") => {
    setView(newView);
    if (newView === "admin") {
      window.location.hash = "admin";
    } else {
      window.location.hash = "";
      // Remove hash cleanly without page reload if possible
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
    }
  };

  // Toast notifier
  const showToast = (text: string, icon = "✅") => {
    setToast({ text, icon, show: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 2800);
  };

  return (
    <>
      {view === "client" ? (
        <ClientView
          hotelData={hotelData}
          setHotelData={setHotelData}
          onOpenAdmin={() => changeView("admin")}
          showToast={showToast}
        />
      ) : (
        <AdminView
          hotelData={hotelData}
          setHotelData={setHotelData}
          onBackToClient={() => changeView("client")}
          showToast={showToast}
        />
      )}

      {/* Global Toast component */}
      <div className={`toast ${toast.show ? "show" : ""}`} id="toast">
        <span id="toastIcon">{toast.icon}</span>
        <span id="toastMsg">{toast.text}</span>
      </div>
    </>
  );
}
