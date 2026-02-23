export enum Page {
  Home = 'Home',
  FaceFitLab = 'Face Fit Lab',
  HealthDashboard = 'Health Dashboard',
  ShopSmart = 'Shop Smart',
  EyewearCare = 'Eyewear Care',
  Profile = 'Profile',
}

export interface UserProfile {
  name: string;
  email: string;
  prescription: {
    left: string;
    right: string;
    pd: number;
  };
}

export interface ScreenTimeEntry {
  date: string;
  hours: number;
}

export interface VisionTestResult {
  date: string;
  leftEye: string; // e.g., "20/20"
  rightEye: string;
}

export interface HealthData {
  screenTime: ScreenTimeEntry[];
  visionTests: VisionTestResult[];
  checkUpReminder: string; // ISO date string
}

export interface Frame {
  id: number;
  name: string;
  shape: string;
  material: string;
  price: number;
  imageUrl: string;
}

export interface Lens {
  id: number;
  name: string;
  type: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface MaintenanceProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface MaintenanceLog {
  id: number;
  date: string;
  task: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FaceShapeAnalysis {
  faceShape: string;
  recommendations: string[];
}
