# sunstone-guard-assist

Prompt: Build the **SUNSTONE** Website
**Overview:** Design and develop a **responsive, professional, and user-friendly website** for **SUNSTONE** – an IoT-based **solar-powered emergency necklace/pendant** for elderly individuals in India. The platform must connect elderly users instantly with nearby verified paramedics, chemists, ambulance drivers, and hospital staff, while also enabling caregivers to monitor health, location, and emergencies in real time.
🔑 Core Features
1. **Paramedic / Responder Portal**
* **Registration System**:
   * Upload ID proof and verify medical credentials.
   * Store exact GPS-based location (NIT Kurukshetra as demo base location).
* **Responder Dashboard**:
   * View **pending emergency requests**.
   * Accept/reject and track **ongoing emergencies**.
   * Access **history of past responses**.
* **Notification System**:
   * Instant alert when an elderly user presses the IoT pendant button.
   * Emergency details shown on dashboard with **exact building-level location** (not just city).
2. **Consumer / Caregiver Portal**
* **Account Management**:
   * Login / Sign-up for pendant owners.
   * Connect IoT pendant with account.
* **Emergency Contacts**:
   * Add, edit, delete up to 5 trusted numbers.
* **Link Verified Paramedics**:
   * Option to connect with nearby responders.
* **Device Dashboard**:
   * Show pendant’s battery, connectivity, and last known GPS location.
   * Display live health metrics (e.g., heart rate, fall detection, temperature, oxygen).
* **Emergency View**:
   * Real-time map showing **nearest moving responders** (like Ola/Uber).
   * Caregiver receives **instant notifications** when the pendant is pressed.
* **History & Records**:
   * Store past incident logs, emergency call recordings, and sensor data.
3. **Shared Features (Both Portals)**
* **Maps & Location Services**:
   * Exact GPS location tracking (Google Maps or OpenStreetMap).
* **Secure Messaging**:
   * Encrypted chat between caregiver and responder.
* **Rural-Friendly UI**:
   * Mobile-first, low-bandwidth optimization.
* **Multi-language Support**:
   * Hindi, Bengali, Tamil, etc., with large text and icon-based navigation.
🎨 Design Requirements
* **Clean, accessible UI** with elderly-friendly design (large fonts, simple icons).
* **Minimal navigation** (3–4 main menu items).
* **Professional + warm look** to match healthcare + solar-powered innovation theme.
* App name **“SUNSTONE”** must be clearly visible with logo and branding.
⚙️ Backend Needs
* **Database**: Users, responders, devices, emergency logs.
* **APIs**:
   * IoT integration (via Wokwi simulator → sends alert on pendant button press).
   * GPS + health metrics updates.
* **Security**: Encrypted communication, secure authentication, OTP login.
* **Real-time Communication**:
   * WebSockets or Firebase for instant notifications & location updates.
📍 Demo Data Setup
* Default demo location: **NIT Kurukshetra**.
* Replace all Western names/places with **Indian names and locations** (e.g., *Amit Sharma – Paramedic, near Sector 7 Kurukshetra*).
🚨 Emergency Flow (Very Important)
1. Elderly presses **pendant button** (via Wokwi IoT).
2. **Server receives request → pushes to nearby responders’ dashboard.**
3. **Responders get notification + map route.**
4. Caregiver portal shows **nearest moving paramedics live on map.**
5. Caregiver also receives notification and can chat with responder.
🎯 Goal
To build a **working prototype website** of SUNSTONE that demonstrates:
* Emergency alert from IoT device → Responder dashboard.
* Real-time location tracking of both elderly & responders.
* Notifications to caregivers and responders.
* Indian context: names, places, languages, accessibility for elderly.
⚡ **Instruction to AI:** Generate the **website structure, UI/UX design, backend architecture, and sample code (React + Node.js/Express + MongoDB preferred)** for SUNSTONE. Ensure **real-time emergency flow works with Wokwi IoT integration.**

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://sunstone-guard-assist.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d11a8db0-b679-4197-b3c9-9adcae247ade).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
