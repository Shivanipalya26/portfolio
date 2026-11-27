export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  points: string[];
};

export const experiences: Experience[] = [
  {
    id: "duochat",
    company: "Duochat",
    role: "Software Developer Engineer - I",
    location: "Indore, India",
    startDate: "2025-08",
    endDate: "2026-10",
    points: [
      "Built and shipped a mobile application from scratch, extending an existing web product to mobile, now live on the Google Play Store with 40+ downloads.",
      "Structured mobile application state and server-data management using Redux Toolkit and RTK Query, establishing a consistent approach to data fetching and cache management across app features.",
      "Integrated WebSocket events for real-time chat and notification updates in the mobile app, connecting incoming server events with the application's UI and state."
    ],
  },
];
