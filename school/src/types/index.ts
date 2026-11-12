export interface SchoolStats {
  established: number;
  students: number;
  teachers: number;
  classrooms: number;
  classesRange: string;
  isVerified: boolean;
  lastUpdated: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: "Academic" | "Admission" | "Circular" | "Holiday" | "Event" | "General" | "Celebration";
  summary: string;
  content: string;
  pdfUrl?: string;
  isImportant?: boolean;
  published: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  category: "Academic" | "Sports" | "Cultural" | "Celebration" | "Meeting";
  description: string;
  image: string;
  isUpcoming: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Campus" | "Classrooms" | "Faculty" | "Sports" | "Cultural Activities" | "Events" | "Student Activities";
  imageUrl: string;
  caption: string;
  date: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: "Academic" | "Sports" | "Cultural" | "Recognition";
  year: string;
  description: string;
  badgeText: string;
}

export interface AdmissionEnquiry {
  id: string;
  parentName: string;
  studentName: string;
  interestedClass: string;
  mobileNumber: string;
  email?: string;
  message?: string;
  createdAt: string;
  status: "New" | "Contacted" | "Under Review" | "Admitted" | "Archived";
}

export interface Facility {
  id: string;
  title: string;
  slug: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
  iconName: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  qualifications?: string;
  messagePreview: string;
  fullMessage: string;
  image: string;
  isPendingVerification: boolean;
}

export interface SiteSettings {
  schoolName: string;
  hindiName: string;
  udiseCode: string;
  establishedYear: number;
  address: string;
  village: string;
  block: string;
  district: string;
  state: string;
  pincode: string;
  schoolType: string;
  managementType: string;
  officialPhonePlaceholder: string;
  officialEmailPlaceholder: string;
  officeHours: string;
  bannerNotice: string;
}
