# Plugzy - AI-Powered EV Charging Ecosystem

> **Next-Generation Smart EV Charging & Home Charger Sharing Platform**

Plugzy is an end-to-end, microservice-architected EV charging platform that seamlessly connects EV drivers with commercial charging stations and peer-to-peer home charger owners. Powered by AI, event streaming, and cloud-native infrastructure, Plugzy optimizes charger availability, dynamic pricing, route planning, and battery health intelligence.

---

## 📌 Table of Contents
- [Architecture Overview](#-architecture-overview)
- [Key Features & User Personas](#-key-features--user-personas)
- [System Microservices](#-system-microservices)
- [AI Engine (Python + FastAPI)](#-ai-engine-python--fastapi)
- [Tech Stack](#-tech-stack)
- [End-to-End User Flow](#-end-to-end-user-flow)
- [Data & Messaging Layer](#-data--messaging-layer)
- [CI/CD & Cloud Infrastructure](#-cicd--cloud-infrastructure)
- [Getting Started](#-getting-started)

---

## 🏗️ Architecture Overview

The system follows a cloud-native, microservices-based architecture built with **Spring Boot** and **Spring Cloud**, complemented by a high-throughput **Apache Kafka** event stream and an **AI Service** powered by Python & FastAPI.

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|  [ Mobile App ]    [ Web App ]    [ Admin ]    [ Homeowner ]    [ Station Owner ] |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                 API GATEWAY (Spring Cloud Gateway)                                |
|             Authentication | Routing | Rate Limiting | Security                   |
+-----------------------------------------------------------------------------------+
                                         |
         +-------------------------------+-------------------------------+
         |                                                               |
         v                                                               v
+------------------------------------+                         +-------------------+
|      MICROSERVICES (Spring Boot)   |                         | EXTERNAL SERVICES |
|  • User Service    • Booking       |                         | • Map API         |
|  • Station Service • Session       |<=======================>| • Payment Gateway |
|  • Home Station    • Payment       |                         | • SMS / Email     |
|  • Earnings Service• Notification  |                         +-------------------+
|  • Verification    • Review        |
|  • Analytics       • AI Service    |
+------------------------------------+
                 |
                 v
+-----------------------------------------------------------------------------------+
|                    EVENT STREAMING & MESSAGE BROKER (Apache Kafka)               |
|   user-created | booking-created | charging-started | payment-success | ...       |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                                   DATA LAYER                                      |
|   PostgreSQL        MongoDB              Redis               S3 / Object Storage  |
|  (User, Payment)   (Stations, Logs)    (Cache, Session)    (Documents, Images)    |
+-----------------------------------------------------------------------------------+
```

---

## 👥 Key Features & User Personas

| Persona | Role in User Service | Core Capabilities |
| :--- | :--- | :--- |
| **⚡ Customer (EV Owner / Driver)** | `DRIVER` | • Search nearby commercial or host-listed chargers<br>• Real-time map navigation, availability, and pricing check<br>• Slot booking & reservation<br>• Seamless start/stop charging via QR / App / RFID<br>• Real-time charging progress tracking & digital payments |
| **🏡 Host (Property & Home Charger Owner)** | `HOST` / `STATION_OWNER` | • List and host their property & charging point on the platform<br>• Set charger availability schedules & custom pricing<br>• Receive & manage incoming booking requests<br>• Automated payout tracking & withdrawal to bank |
| **🏢 Commercial Station Owner** | `STATION_OWNER` | • Multi-station fleet & hardware management<br>• Live station monitoring & tariff configuration<br>• Comprehensive earnings & usage analytics |
| **🛡️ Admin / CRM User** | `ADMIN` | • Full CRM operations: manage customer & host accounts, support tickets, and user disputes<br>• Property, charger, & host document verification and approvals<br>• Platform-wide monitoring, compliance, RBAC, & fraud detection<br>• Analytics dashboard & operational reporting |

---

## 🧩 System Microservices

| Service Name | Description |
| :--- | :--- |
| **User Service** | User registration, authentication, JWT security, profile management, and role-based access control (RBAC) across three core user types: **Admin / CRM (`ADMIN`)** for internal CRM, account management, approvals, and dispute handling; **Customer (`DRIVER`)** for EV drivers searching and booking stations; and **Host (`HOST` / `STATION_OWNER`)** for property owners hosting chargers on the platform. |
| **Station Service** | Commercial charging station onboarding, geolocation indexing, charger type specs, and operational status. |
| **Home Station Service** | Home charger onboarding, availability calendar management, host verification, and host-specific rates. |
| **Booking Service** | Slot booking algorithms, reservation schedules, cancellation workflows, and time-block management. |
| **Charging Session Service** | Real-time session monitoring, start/stop charging triggers (QR code, RFID, remote app control), energy consumption metrics. |
| **Payment Service** | Multi-gateway integration (Stripe, Razorpay), automated invoicing, refunds, and transaction logging. |
| **Earnings Service** | Revenue splitting, host commission processing, payout schedules, and ledger accounting. |
| **Notification Service** | Multi-channel notifications (Push, SMS via Twilio, Email via SendGrid) for booking confirmations, charge status, and alerts. |
| **Verification Service** | Automated & manual verification of charger safety specs, host identity, and property documents. |
| **Review Service** | Rating system, user feedback, charger review aggregation, and host reputation scoring. |
| **Analytics Service** | Platform metrics, revenue reports, utilization rates, and operational insights. |
| **AI Service** | Predictive intelligence, dynamic pricing engines, smart recommendations, and battery health models. |

---

## 🤖 AI Engine (Python + FastAPI)

The AI module operates asynchronously, leveraging real-time data from Kafka and historical databases:

* **📈 Demand Prediction:** Forecasts regional charging demand using spatial-temporal ML models to optimize grid load and station planning.
* **🎯 Smart Recommendations:** Recommends the optimal charging station based on distance, price, battery status, connector type, and real-time waiting times.
* **💲 Dynamic Pricing:** Adjusts charging rates dynamically during peak hours or power grid stress to maximize host revenue and balance demand.
* **🔋 Battery Health Prediction:** Analyzes charging curves and power draw patterns to notify drivers of battery degradation or charging anomalies.
* **💬 Chatbot Assistant:** Conversational AI agent assisting users with natural language queries, booking troubleshooting, and station discovery.
* **🚨 Fraud Detection:** Anomaly detection algorithms to flag suspicious charging sessions, payment abuse, or host spoofing.

---

## 🛠️ Tech Stack

### Backend & Microservices
- **Languages/Frameworks:** Java 17+, Spring Boot, Spring Cloud (Gateway, Service Discovery)
- **AI / ML Service:** Python 3.10+, FastAPI, PyTorch / Scikit-Learn
- **Event Broker:** Apache Kafka

### Data & Caching
- **Relational DB:** PostgreSQL (Users, Bookings, Transactions, Earnings)
- **NoSQL DB:** MongoDB (Station Catalogs, Real-Time Telemetry Logs, Reviews)
- **In-Memory Cache:** Redis (Session State, Rate Limiting, High-Frequency Cache)
- **Object Storage:** AWS S3 (Images, Verification Documents, Reports)

### Frontend & Mobile
- **Web App:** React.js, Redux Toolkit, Tailwind CSS
- **Dashboards:** Dedicated React Portals for Admins, Homeowners, and Commercial Station Owners
- **Mobile App:** Flutter / React Native (Cross-Platform iOS & Android)

### DevOps, Cloud & Infrastructure
- **Containerization & Orchestration:** Docker, Kubernetes (AWS EKS)
- **CI/CD:** Jenkins, GitHub Actions
- **Cloud Infrastructure (AWS):** EC2, EKS, RDS, ElastiCache, S3, IAM, Route53
- **Monitoring & Observability:** Prometheus, Grafana, ELK Stack (Elasticsearch, Logstash, Kibana), Jaeger Tracing

---

## 🔄 End-to-End User Flow

```
[1. User Registration/Login]
             │
             ▼
[2. Search Nearby Chargers] (Commercial or Peer-to-Peer Home Chargers)
             │
             ▼
[3. View Station Details] (Availability, Price, Rating, Distance, Charger Type)
             │
             ▼
[4. Book Charging Slot]
             │
             ▼
[5. Navigate to Location] (Integrated Maps API)
             │
             ▼
[6. Start Charging] (QR Scan / Mobile App / RFID Trigger)
             │
             ▼
[7. Charging in Progress] (Real-time Telemetry & Battery Monitoring)
             │
             ▼
[8. Payment Processing] (Automated Checkout via Payment Gateway)
             │
             ▼
[9. Owner Payout] (Automated Host Earnings Credit)
             │
             ▼
[10. AI Analytics Feedback Loop] (Refines Recommendations, Pricing & Predictions)
```

---

## 🚀 Getting Started

### Prerequisites
- **JDK 17** or higher
- **Maven 3.8+**
- **Docker & Docker Desktop** (for running local dependencies like Postgres, Mongo, Redis, Kafka)
- **Python 3.10+** (for the AI Service module)

### Local Development Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/YourUsername/Plugzy-Smart-AI.git
   cd Plugzy-Smart-AI
   ```

2. **Start Infrastructure Containers (Kafka, DBs, Redis):**
   ```bash
   docker-compose up -d
   ```

3. **Build & Run Spring Boot Microservices:**
   ```bash
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

4. **Run AI Engine (FastAPI):**
   ```bash
   cd ai-service
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```

---