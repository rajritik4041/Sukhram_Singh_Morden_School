"use client";

import { useEffect, useState } from "react";
import {
  Notice,
  AdmissionEnquiry,
  SchoolStats,
  SchoolEvent,
  GalleryItem,
  Achievement,
  Facility,
  LeadershipMember,
  SiteSettings,
} from "@/types";
import {
  initialNotices,
  initialEvents,
  galleryItems,
  achievementsData,
  facilitiesData,
  leadershipMembers,
  provisionalStats,
  siteSettings,
} from "./data";

const STORAGE_KEYS = {
  NOTICES: "ssmps_notices",
  ENQUIRIES: "ssmps_enquiries",
  STATS: "ssmps_stats",
  EVENTS: "ssmps_events",
  GALLERY: "ssmps_gallery",
  ACHIEVEMENTS: "ssmps_achievements",
  FACILITIES: "ssmps_facilities",
  LEADERSHIP: "ssmps_leadership",
  SETTINGS: "ssmps_settings",
};

// Initial enquiries sample
const sampleEnquiries: AdmissionEnquiry[] = [
  {
    id: "enq-101",
    parentName: "Rameshwar Prasad",
    studentName: "Aditya Kumar",
    interestedClass: "Class 5",
    mobileNumber: "+91 98765 43210",
    email: "rameshwar@example.com",
    message: "Interested in admission for Class 5 for session 2025-26. Please share timing to visit.",
    createdAt: "2025-02-28T10:15:00Z",
    status: "New",
  },
  {
    id: "enq-102",
    parentName: "Sunita Devi",
    studentName: "Priya Singh",
    interestedClass: "Class 1",
    mobileNumber: "+91 94150 12345",
    email: "sunita.singh@example.com",
    message: "Seeking admission in primary section. Please inform about uniform and books.",
    createdAt: "2025-02-25T14:40:00Z",
    status: "Contacted",
  },
  {
    id: "enq-103",
    parentName: "Anil Patel",
    studentName: "Vikas Patel",
    interestedClass: "Class 7",
    mobileNumber: "+91 99360 88776",
    email: "",
    message: "Transfer from rural school to Robertsganj area. Inquiring about computer facilities.",
    createdAt: "2025-02-20T09:30:00Z",
    status: "Under Review",
  },
];

export function getStoredData<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setStoredData<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event("ssmps_data_updated"));
  } catch (e) {
    console.error("Failed to save to localStorage", e);
  }
}

// React hooks to consume live data across entire app
export function useSchoolData() {
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [events, setEvents] = useState<SchoolEvent[]>(initialEvents);
  const [gallery, setGallery] = useState<GalleryItem[]>(galleryItems);
  const [achievements, setAchievements] = useState<Achievement[]>(achievementsData);
  const [facilities, setFacilities] = useState<Facility[]>(facilitiesData);
  const [leadership, setLeadership] = useState<LeadershipMember[]>(leadershipMembers);
  const [stats, setStats] = useState<SchoolStats>(provisionalStats);
  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>(sampleEnquiries);
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  const reloadData = () => {
    setNotices(getStoredData(STORAGE_KEYS.NOTICES, initialNotices));
    setEvents(getStoredData(STORAGE_KEYS.EVENTS, initialEvents));
    setGallery(getStoredData(STORAGE_KEYS.GALLERY, galleryItems));
    setAchievements(getStoredData(STORAGE_KEYS.ACHIEVEMENTS, achievementsData));
    setFacilities(getStoredData(STORAGE_KEYS.FACILITIES, facilitiesData));
    setLeadership(getStoredData(STORAGE_KEYS.LEADERSHIP, leadershipMembers));
    setStats(getStoredData(STORAGE_KEYS.STATS, provisionalStats));
    setEnquiries(getStoredData(STORAGE_KEYS.ENQUIRIES, sampleEnquiries));
    setSettings(getStoredData(STORAGE_KEYS.SETTINGS, siteSettings));
  };

  useEffect(() => {
    reloadData();
    setIsLoaded(true);

    const handleUpdate = () => reloadData();
    window.addEventListener("ssmps_data_updated", handleUpdate);
    return () => window.removeEventListener("ssmps_data_updated", handleUpdate);
  }, []);

  // Enquiries
  const addEnquiry = (enquiry: Omit<AdmissionEnquiry, "id" | "createdAt" | "status">) => {
    const newEnquiry: AdmissionEnquiry = {
      ...enquiry,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "New",
    };
    const updated = [newEnquiry, ...enquiries];
    setEnquiries(updated);
    setStoredData(STORAGE_KEYS.ENQUIRIES, updated);
    return newEnquiry;
  };

  const updateEnquiryStatus = (id: string, status: AdmissionEnquiry["status"]) => {
    const updated = enquiries.map((e) => (e.id === id ? { ...e, status } : e));
    setEnquiries(updated);
    setStoredData(STORAGE_KEYS.ENQUIRIES, updated);
  };

  const deleteEnquiry = (id: string) => {
    const updated = enquiries.filter((e) => e.id !== id);
    setEnquiries(updated);
    setStoredData(STORAGE_KEYS.ENQUIRIES, updated);
  };

  // Notices
  const addNotice = (notice: Omit<Notice, "id">) => {
    const newNotice: Notice = {
      ...notice,
      id: `not-${Date.now()}`,
    };
    const updated = [newNotice, ...notices];
    setNotices(updated);
    setStoredData(STORAGE_KEYS.NOTICES, updated);
  };

  const updateNotice = (id: string, partial: Partial<Notice>) => {
    const updated = notices.map((n) => (n.id === id ? { ...n, ...partial } : n));
    setNotices(updated);
    setStoredData(STORAGE_KEYS.NOTICES, updated);
  };

  const deleteNotice = (id: string) => {
    const updated = notices.filter((n) => n.id !== id);
    setNotices(updated);
    setStoredData(STORAGE_KEYS.NOTICES, updated);
  };

  // Events
  const addEvent = (event: Omit<SchoolEvent, "id">) => {
    const newEvent: SchoolEvent = { ...event, id: `ev-${Date.now()}` };
    const updated = [newEvent, ...events];
    setEvents(updated);
    setStoredData(STORAGE_KEYS.EVENTS, updated);
  };

  const updateEvent = (id: string, partial: Partial<SchoolEvent>) => {
    const updated = events.map((e) => (e.id === id ? { ...e, ...partial } : e));
    setEvents(updated);
    setStoredData(STORAGE_KEYS.EVENTS, updated);
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    setStoredData(STORAGE_KEYS.EVENTS, updated);
  };

  // Gallery / Activities
  const addGalleryItem = (item: Omit<GalleryItem, "id">) => {
    const newItem: GalleryItem = { ...item, id: `gal-${Date.now()}` };
    const updated = [newItem, ...gallery];
    setGallery(updated);
    setStoredData(STORAGE_KEYS.GALLERY, updated);
  };

  const updateGalleryItem = (id: string, partial: Partial<GalleryItem>) => {
    const updated = gallery.map((g) => (g.id === id ? { ...g, ...partial } : g));
    setGallery(updated);
    setStoredData(STORAGE_KEYS.GALLERY, updated);
  };

  const deleteGalleryItem = (id: string) => {
    const updated = gallery.filter((g) => g.id !== id);
    setGallery(updated);
    setStoredData(STORAGE_KEYS.GALLERY, updated);
  };

  // Achievements
  const addAchievement = (item: Omit<Achievement, "id">) => {
    const newItem: Achievement = { ...item, id: `ach-${Date.now()}` };
    const updated = [newItem, ...achievements];
    setAchievements(updated);
    setStoredData(STORAGE_KEYS.ACHIEVEMENTS, updated);
  };

  const updateAchievement = (id: string, partial: Partial<Achievement>) => {
    const updated = achievements.map((a) => (a.id === id ? { ...a, ...partial } : a));
    setAchievements(updated);
    setStoredData(STORAGE_KEYS.ACHIEVEMENTS, updated);
  };

  const deleteAchievement = (id: string) => {
    const updated = achievements.filter((a) => a.id !== id);
    setAchievements(updated);
    setStoredData(STORAGE_KEYS.ACHIEVEMENTS, updated);
  };

  // Facilities
  const updateFacility = (id: string, partial: Partial<Facility>) => {
    const updated = facilities.map((f) => (f.id === id ? { ...f, ...partial } : f));
    setFacilities(updated);
    setStoredData(STORAGE_KEYS.FACILITIES, updated);
  };

  const addFacility = (facility: Omit<Facility, "id">) => {
    const newFacility: Facility = { ...facility, id: `fac-${Date.now()}` };
    const updated = [...facilities, newFacility];
    setFacilities(updated);
    setStoredData(STORAGE_KEYS.FACILITIES, updated);
  };

  const deleteFacility = (id: string) => {
    const updated = facilities.filter((f) => f.id !== id);
    setFacilities(updated);
    setStoredData(STORAGE_KEYS.FACILITIES, updated);
  };

  // Leadership
  const updateLeadershipMember = (id: string, partial: Partial<LeadershipMember>) => {
    const updated = leadership.map((l) => (l.id === id ? { ...l, ...partial } : l));
    setLeadership(updated);
    setStoredData(STORAGE_KEYS.LEADERSHIP, updated);
  };

  // Stats & Settings
  const updateStats = (newStats: SchoolStats) => {
    setStats(newStats);
    setStoredData(STORAGE_KEYS.STATS, newStats);
  };

  const updateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    setStoredData(STORAGE_KEYS.SETTINGS, newSettings);
  };

  return {
    isLoaded,
    notices,
    events,
    gallery,
    achievements,
    facilities,
    leadership,
    stats,
    enquiries,
    settings,
    addEnquiry,
    updateEnquiryStatus,
    deleteEnquiry,
    addNotice,
    updateNotice,
    deleteNotice,
    addEvent,
    updateEvent,
    deleteEvent,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    addAchievement,
    updateAchievement,
    deleteAchievement,
    updateFacility,
    addFacility,
    deleteFacility,
    updateLeadershipMember,
    updateStats,
    updateSettings,
  };
}
