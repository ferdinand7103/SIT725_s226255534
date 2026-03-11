# Software Requirements Specification (SRS)
## Locate a Socket (Web Application)

### Document Control
- **Version**: 1.0  
- **Date**: 2026-03-11  
- **Prepared for**: SIT725 (Week 2)  
- **Prepared by**: (your name)  

---

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) defines the functional and non-functional requirements for **Locate a Socket**, a web application that helps electric vehicle (EV) drivers **find charging stations along their routes**, **access station details/availability**, and **make secure payments for EV charging**.

### 1.2 Scope
Locate a Socket is a location-based web application for EV drivers and charging-station operators. The system will:
- Allow users to locate nearby or en-route charging stations using map-based search.
- Provide station information (connector types, pricing, availability, amenities, operating hours).
- Enable navigation support via route planning.
- Enable secure payment for charging sessions and provide receipts.
- Offer user features such as favourites, history, and notifications (where applicable).

Out of scope for the initial release (unless stated otherwise): manufacturing/firmware, direct control of hardware without an operator API, and offline-first navigation.

### 1.3 Definitions, Acronyms, and Abbreviations
- **EV**: Electric Vehicle  
- **SRS**: Software Requirements Specification  
- **GPS**: Global Positioning System  
- **PII**: Personally Identifiable Information  
- **MVP**: Minimum Viable Product  
- **Payment Gateway**: Third-party service used to process payments (e.g., Stripe)  

### 1.4 References
- SIT725 Week 2 SRS task instructions (template referenced as “Week2/Task 2.1P.docx”).  

### 1.5 Overview
Section 2 describes the product and users. Section 3 lists system features and functional requirements. Sections 4–6 cover interfaces, non-functional requirements, and constraints/assumptions.

---

## 2. Overall Description

### 2.1 Product Perspective
Locate a Socket is a web application (mobile-friendly) that integrates with:
- A mapping/geolocation service (for search, route, and distance/time estimates).
- A charging-station data source (operator-managed database and/or aggregated directory).
- A payment gateway for secure transactions.
- Optional operator APIs for live availability/session state (where supported).

### 2.2 Product Functions (High-Level)
- Account management (sign up/in/out, profile, saved vehicles/preferences).
- Location-based search (near me, along route, filters).
- Station detail view (connectors, price, availability, amenities).
- Route planning and station selection.
- Start/stop charging session (where supported) and pay securely.
- Receipts, charging history, favourites.
- Operator portal (optional for MVP): add/update station information and pricing.

### 2.3 User Classes and Characteristics
- **EV Driver (Primary user)**: searches for stations, navigates, pays, reviews history.
- **Guest User**: can browse stations; payment/session actions require account.
- **Station Operator/Admin**: manages station listings, pricing, and availability feeds.
- **System Administrator**: manages users, fraud prevention flags, platform settings.

### 2.4 Operating Environment
- **Client**: modern web browsers (Chrome, Edge, Safari, Firefox), responsive for mobile.
- **Server**: Node.js/Express (or equivalent) with a database (SQL/NoSQL).
- **External services**: Maps API, Payment Gateway, Email/SMS provider (optional).

### 2.5 Design and Implementation Constraints
- Must comply with relevant privacy and payment security requirements.
- Must not store raw card details (payment handled by gateway tokenization).
- Availability data quality depends on external provider/operator integration.

### 2.6 Assumptions and Dependencies
- Users grant location permission for best experience; manual location entry is provided.
- Reliable internet is required for live maps, routing, and payment.
- Station data is available from operators or a curated dataset.

---

## 3. System Features and Functional Requirements

### 3.1 Feature: User Registration and Authentication
**Description**: Users create accounts and authenticate to access payment and personal features.

**Functional Requirements**
- **FR-1**: The system shall allow a user to register with email and password (or OAuth if supported).
- **FR-2**: The system shall verify ownership of the email address (verification link or OTP).
- **FR-3**: The system shall allow a user to sign in and sign out.
- **FR-4**: The system shall allow password reset via email.
- **FR-5**: The system shall enforce session expiration and secure cookie/session handling.

### 3.2 Feature: Locate Stations (Near Me)
**Description**: Users search charging stations near their current or chosen location.

**Functional Requirements**
- **FR-6**: The system shall obtain the user’s current location (with permission) or accept a typed address/suburb/postcode.
- **FR-7**: The system shall display nearby charging stations on a map and in a list view.
- **FR-8**: The system shall allow filtering by connector type, charging speed (kW), price range, availability, and distance.
- **FR-9**: The system shall support sorting results by distance, price, and estimated wait time (if data exists).

### 3.3 Feature: Route Planning (Along My Route)
**Description**: Users plan a trip and find charging stations along the route.

**Functional Requirements**
- **FR-10**: The system shall allow the user to enter an origin and destination.
- **FR-11**: The system shall generate one or more routes and show charging stations along the selected route.
- **FR-12**: The system shall allow users to adjust the route by selecting a preferred station stop.
- **FR-13**: The system shall show detour distance/time for each candidate station.

### 3.4 Feature: Station Details
**Description**: Users view details of a station before deciding to charge.

**Functional Requirements**
- **FR-14**: The system shall display station details including address, operating hours, connector types, power rating, pricing model, and number of bays.
- **FR-15**: The system shall display availability status per connector/bay when live data is available; otherwise it shall show the last updated time and best-known status.
- **FR-16**: The system shall display amenities (e.g., restrooms, food, parking fees) if provided.
- **FR-17**: The system shall provide a link/button to open navigation directions in the user’s preferred maps application.

### 3.5 Feature: Secure Payment and Charging Session
**Description**: Users pay for charging securely and receive confirmation.

**Functional Requirements**
- **FR-18**: The system shall allow users to add, remove, and select a payment method using a payment gateway (no raw card storage on the platform).
- **FR-19**: The system shall show an estimated cost (when pricing is known) before charging starts.
- **FR-20**: The system shall initiate a payment authorization/hold prior to starting a charging session (where supported by operator).
- **FR-21**: The system shall confirm session start and show session status (charging, paused, completed) when supported.
- **FR-22**: The system shall compute the final amount based on energy/time pricing returned by the operator (or platform rules) and capture payment.
- **FR-23**: The system shall issue a receipt after payment capture and allow the user to download/email it.
- **FR-24**: The system shall handle failed payments gracefully and prevent session start (or stop/lock access as per operator policy).

### 3.6 Feature: History, Favourites, and Notifications
**Description**: Users keep records and preferences for repeat usage.

**Functional Requirements**
- **FR-25**: The system shall maintain a charging history list (station, date/time, kWh, total cost, receipt).
- **FR-26**: The system shall allow the user to favourite/unfavourite stations.
- **FR-27**: The system shall allow optional notifications for session completion and payment receipts (email; SMS/push optional).

### 3.7 Feature: Station Operator / Admin Management (Optional for MVP)
**Description**: Operators maintain accurate station data.

**Functional Requirements**
- **FR-28**: The system shall allow an operator/admin to create and update station listings (location, connectors, pricing, hours).
- **FR-29**: The system shall log changes to pricing and station details with timestamps and user identity.
- **FR-30**: The system shall allow an admin to deactivate stations that are closed or invalid.

---

## 4. External Interface Requirements

### 4.1 User Interfaces
- Map + list split view for station search results.
- Station detail page with primary actions: **Navigate**, **Start Charging** (if supported), **Pay**, **Favourite**.
- Checkout flow hosted/embedded by payment gateway UI elements.
- Mobile-first responsive layout with accessible controls and clear status messages.

### 4.2 Hardware Interfaces
No direct hardware interface is required for the web application. Any charger control/telemetry is via operator APIs.

### 4.3 Software Interfaces
- **Maps/Geocoding**: map tiles, geocoding, routing, ETA.
- **Payment Gateway API**: tokenization, payment intents/charges, webhooks.
- **Operator/Directory APIs (optional)**: station availability, session start/stop, pricing.
- **Email/SMS (optional)**: transactional notifications.

### 4.4 Communications Interfaces
All client-server and server-service communication shall use HTTPS/TLS. Webhooks (payment status) shall be verified and authenticated.

---

## 5. Non-Functional Requirements

### 5.1 Performance
- **NFR-1**: The system shall load the initial search/map view within 3 seconds on a typical mobile connection (subject to third-party map performance).
- **NFR-2**: The system shall return station search results within 2 seconds for common queries (cached where appropriate).

### 5.2 Security
- **NFR-3**: The system shall enforce HTTPS for all traffic.
- **NFR-4**: The system shall not store raw payment card data; payment details must be tokenized via the gateway.
- **NFR-5**: The system shall hash passwords using a strong adaptive algorithm (e.g., bcrypt/argon2).
- **NFR-6**: The system shall implement role-based access control for operator/admin features.
- **NFR-7**: The system shall log security-relevant events (login attempts, payment events, admin edits).

### 5.3 Privacy
- **NFR-8**: The system shall collect only necessary location data and display clear consent/permission prompts.
- **NFR-9**: The system shall provide a way for users to delete their account and associated personal data (subject to legal retention for receipts).

### 5.4 Usability & Accessibility
- **NFR-10**: The UI shall be usable on mobile screens and meet basic accessibility expectations (keyboard navigation, sufficient contrast, readable font sizes).
- **NFR-11**: The system shall present clear error messages and recovery actions (e.g., “Payment failed—try another card”).

### 5.5 Reliability & Availability
- **NFR-12**: The system shall provide a status page/health endpoint for monitoring.
- **NFR-13**: The system shall degrade gracefully when external services fail (e.g., show cached stations if live availability is down).

### 5.6 Maintainability
- **NFR-14**: The system shall separate concerns between UI, API, and data layers to support future integrations (more operators, pricing models).

---

## 6. Data Requirements

### 6.1 Core Data Entities (Conceptual)
- **User**: id, name, email, hashed_password, preferences, created_at
- **Vehicle (optional)**: user_id, connector preferences, battery/range preferences
- **Station**: id, name, operator, coordinates, address, hours, amenities
- **Connector/Bay**: station_id, connector_type, max_kw, status, last_updated
- **Tariff/Pricing**: station_id or operator_id, pricing rules, currency, effective dates
- **Session**: user_id, station_id, start/end time, kWh, cost, status
- **Payment**: session_id, gateway reference, amount, status, receipt link

---

## 7. Use Case Summaries

### UC-1: Find Nearby Station
- **Actor**: EV Driver
- **Preconditions**: User grants location or enters a location.
- **Main Flow**: Open app → “Near me” search → apply filters → view results → open station details.
- **Postconditions**: Station candidate identified.

### UC-2: Find Stations Along Route
- **Actor**: EV Driver
- **Preconditions**: User provides origin and destination.
- **Main Flow**: Enter trip → view route → view stations along route → choose stop → open navigation.

### UC-3: Start Charging and Pay
- **Actor**: EV Driver
- **Preconditions**: Authenticated user; payment method available; station supports session/payment integration.
- **Main Flow**: Select station → review pricing → authorize payment → start session → monitor status → end session → final charge → receipt.
- **Alternative Flow**: Payment fails → user selects different method or cancels.

---

## 8. Business Model (High-Level, Supporting Requirements)
The application’s business model may include one or more of:
- **Per-transaction fee**: platform takes a small commission per completed charging payment.
- **Operator subscription**: operators pay monthly for listing management and analytics.
- **Sponsored placement**: paid featured listings (must be labelled as sponsored).

Business model choices shall not compromise search fairness: sponsored results must be clearly indicated.

---

## 9. Acceptance Criteria (MVP)
- Users can search stations near a location and view details.
- Users can plan a route and see stations along that route.
- Users can securely pay for a charging session (using a gateway) and receive a receipt.
- Core non-functional requirements for security (HTTPS, tokenized payments, hashed passwords) are met.

