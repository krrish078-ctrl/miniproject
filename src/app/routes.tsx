import { createBrowserRouter } from "react-router";
import Root from "./Root";
import { SplashScreen } from "./screens/SplashScreen";
import { WelcomeScreen } from "./screens/WelcomeScreen";
import { ProfileSetupScreen } from "./screens/ProfileSetupScreen";
import { PermissionsScreen } from "./screens/PermissionsScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { MedicinesScreen } from "./screens/MedicinesScreen";
import { AddMedicineScreen } from "./screens/AddMedicineScreen";
import { MedicineDetailsScreen } from "./screens/MedicineDetailsScreen";
import { CalendarScreen } from "./screens/CalendarScreen";
import { AddAppointmentScreen } from "./screens/AddAppointmentScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { NotificationScreen } from "./screens/NotificationScreen";
import { FamilyHubScreen } from "./screens/FamilyHubScreen";
import { VitalsScreen } from "./screens/VitalsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: SplashScreen },
      { path: "welcome", Component: WelcomeScreen },
      { path: "setup", Component: ProfileSetupScreen },
      { path: "permissions", Component: PermissionsScreen },
      { path: "home", Component: HomeScreen },
      { path: "medicines", Component: MedicinesScreen },
      { path: "medicines/add", Component: AddMedicineScreen },
      { path: "medicines/:id", Component: MedicineDetailsScreen },
      { path: "calendar", Component: CalendarScreen },
      { path: "calendar/add-appointment", Component: AddAppointmentScreen },
      { path: "profile", Component: ProfileScreen },
      { path: "settings", Component: SettingsScreen },
      { path: "notification", Component: NotificationScreen },
      { path: "family", Component: FamilyHubScreen },
      { path: "vitals", Component: VitalsScreen },
    ],
  },
]);
