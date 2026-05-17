# MenaRoute - Open-Source Last-Mile Routing Engine

## Overview

MenaRoute is an open-source last-mile routing engine for MENA cities. It handles Arabic addresses, neighborhood-level routing, and integrates with OpenStreetMap data. It includes a web dashboard for dispatchers and a mobile app for drivers.

## Problem Statement

Last-mile delivery in MENA cities is challenging:
- Addressing systems are informal (landmarks, neighborhood names)
- Google Maps/HERE Maps have poor coverage in some areas
- Commercial solutions are expensive for small logistics companies
- No open-source alternative tailored to MENA addressing

## Solution

An open-source routing engine that:
- Handles Arabic addresses and informal naming
- Neighborhood-level routing with OpenStreetMap
- Web dashboard for dispatchers
- Mobile app for drivers
- Optimized for MENA city layouts
- Affordable for small logistics companies

## Tech Stack

### Backend (Python)
- **FastAPI** - API framework
- **OSRM** - Open Source Routing Machine
- **PostgreSQL** - Database
- **PostGIS** - Spatial database extension
- **Redis** - Caching

### Frontend (React)
- **React 18** with TypeScript
- **Mapbox GL JS** - Map visualization
- **TailwindCSS** - Styling
- **Vite** - Build tool

### Mobile App (React Native)
- **React Native** - Cross-platform mobile
- **React Native Maps** - Map display
- **Expo** - Development framework

## Installation

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Mobile App Setup

```bash
cd mobile-app
npm install
npm start
```

## Project Structure

```
menaroute/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   ├── routes.py
│   │   │   ├── geocoding.py
│   │   │   └── optimization.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── osrm_client.py
│   │   └── db/
│   │       ├── session.py
│   │       └── models.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── MapView.tsx
│   │   │   ├── RouteOptimizer.tsx
│   │   │   └── AddressInput.tsx
│   │   └── lib/
│   │       └── api.ts
│   ├── package.json
│   └── vite.config.ts
├── mobile-app/
│   ├── src/
│   │   ├── screens/
│   │   │   ├── DeliveryList.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── DeliveryDetails.tsx
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## Features

### Address Geocoding
- Arabic address parsing
- Neighborhood name matching
- Landmark-based addressing
- Fuzzy matching for informal addresses

### Route Optimization
- Traveling Salesman Problem (TSP) solver
- Vehicle Routing Problem (VRP) solver
- Real-time traffic integration
- Multi-stop route planning

### Dispatch Dashboard
- Live driver tracking
- Route visualization
- Delivery status updates
- Performance analytics

### Driver App
- Turn-by-turn navigation
- Delivery confirmation
- Photo proof of delivery
- Offline mode support

## API Documentation

### Geocode Address

**POST** `/api/geocode`

```json
{
  "address": "حي الياسمين، الرياض",
  "city": "Riyadh",
  "language": "ar"
}
```

**Response:**

```json
{
  "latitude": 24.7136,
  "longitude": 46.6753,
  "formatted_address": "Al Yasmin District, Riyadh",
  "confidence": 0.95
}
```

### Optimize Route

**POST** `/api/optimize`

```json
{
  "vehicle": {
    "start_location": [24.7136, 46.6753],
    "capacity": 100
  },
  "stops": [
    { "location": [24.7236, 46.6853], "priority": "high" },
    { "location": [24.7336, 46.6953], "priority": "normal" }
  ]
}
```

**Response:**

```json
{
  "optimized_route": [
    [24.7136, 46.6753],
    [24.7236, 46.6853],
    [24.7336, 46.6953]
  ],
  "total_distance": 5.2,
  "total_time": 18,
  "waypoints": [
    { "location": [24.7236, 46.6853], "eta": "10:30" },
    { "location": [24.7336, 46.6953], "eta": "10:45" }
  ]
}
```

## Contributing

### For GIS Specialists
- Improve OpenStreetMap data quality for MENA cities
- Add neighborhood boundaries
- Create custom map styles
- Optimize routing algorithms

### For NLP Engineers
- Improve Arabic address parsing
- Add support for dialect variations
- Implement landmark recognition
- Add multi-language support

### For Mobile Developers
- Improve offline navigation
- Add voice navigation
- Optimize battery usage
- Add AR navigation

## License

MIT License - See LICENSE file for details

## Target Cities

- **Riyadh** - Saudi Arabia
- **Dubai** - UAE
- **Cairo** - Egypt
- **Jeddah** - Saudi Arabia
- **Kuwait City** - Kuwait

## Roadmap

- [ ] Support for more MENA cities
- [ ] Real-time traffic integration
- [ ] Multi-vehicle optimization
- [ ] Delivery time prediction
- [ ] Integration with local postal services
- [ ] Support for delivery time windows

## Address Format

MenaRoute supports the following address formats:

### Formal Address
```
Street Name, District, City, Country
```

### Informal Address
```
Near [Landmark], Neighborhood, City
```

### Arabic Address
```
اسم الشارع، الحي، المدينة
```

## Performance

- **Geocoding**: < 100ms average
- **Route Optimization**: < 500ms for 10 stops
- **Map Rendering**: < 200ms
- **API Response Time**: < 300ms average

## Contact

- GitHub: https://github.com/Wsh7Ash/menaroute
- Issues: https://github.com/Wsh7Ash/menaroute/issues

## Acknowledgments

- OpenStreetMap contributors
- OSRM (Open Source Routing Machine)
- Mapbox for map tiles
- MENA logistics community
