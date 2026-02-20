# Real Estate Property Finder

A full-featured real estate platform built with React, featuring interactive Mapbox maps, advanced geospatial search, and a comprehensive Puppeteer integration testing suite. This project demonstrates complex map-based user interactions, third-party API integration, and asynchronous UI testing in a fully containerized Docker environment.

## 🚀 Features

* **Interactive Mapbox Integration:** Visualizes 30+ property listings across San Francisco, Los Angeles, and New York using Mapbox GL JS.
* **Advanced Geospatial Search:** * Location autocomplete with map fly-to functionality.
  * Radius-based search filtering.
  * Interactive polygon boundary drawing for custom search areas.
* **Property Filtering:** Filter listings by price range and bedroom count.
* **Saved Searches:** Persist search criteria and active filters using local storage to load them later.
* **Property Details:** Dedicated detail pages with nearby amenity distance calculations.
* **Automated Integration Testing:** A robust suite of headless browser tests using Puppeteer and Jest to validate asynchronous map events and UI interactions.

## 🛠 Tech Stack

* **Frontend:** React 18, React Router, Vite, Custom CSS
* **Geospatial:** Mapbox GL JS
* **Testing:** Jest, Puppeteer
* **Containerization:** Docker, Docker Compose

## ⚙️ Prerequisites

To run this application and its testing suite, you will need:
* [Docker](https://www.docker.com/) and Docker Compose installed on your machine.
* A Mapbox API Key (for local development only). The automated test suite uses a mock token provided in `.env.example`.

## 📦 Setup and Configuration

1. **Navigate to the project directory:**
   Open your terminal and ensure you are in the root directory of the project.

2. **Environment Variables:**
   The project requires specific environment variables for the Mapbox integration.
   * **For Automated Evaluation:** The evaluator will use the provided `.env.example` file which contains the required mock tokens.
   * **For Local Development:** Create a `.env` file in the root directory and add your real Mapbox Public Access Token:
     ```env
     VITE_MAPBOX_ACCESS_TOKEN=your_real_mapbox_token_here
     ```

## 🐳 Running with Docker (Evaluation Environment)

This project is fully containerized to ensure a seamless evaluation process. The `docker-compose.yml` file defines two services: the main `app` (running on port 3006) and the `puppeteer-integration-tests` runner.

**To build and start the application:**
```bash
docker-compose up --build -d
```

The application will be accessible at `http://localhost:3006`.

### To execute the integration test suite:
The testing container automatically runs the Jest/Puppeteer suite against the application container. Test results, including   `integration-report.json`, `geospatial-test-summary.json`, and any screenshots, are outputted to the mounted `./test-results` directory on your host machine.

To manually trigger the tests inside the container:

```Bash
docker-compose exec puppeteer-integration-tests npm run test:integration
```

## 💻 Local Development
If you wish to run the project locally without Docker:

1. **Install dependencies:**
```Bash
npm install
```

2. **Start the development server:**
```Bash
npm run dev
```

3. **Run the integration tests locally** (ensure the dev server is running in a separate terminal):
```Bash
npm run test:integration
```

## 📂 Project Structure
- `/src/components`: Reusable UI components (PropertyCard, MapComponent).

- `/src/pages`: Main application views (Properties, PropertyDetail, AdvancedSearch, SavedSearches).

- `/src/data`: Contains mockProperties.json with the seeded application data.

- `/tests/integration`: Puppeteer test scripts validating core requirements.

- `Dockerfile` & `Dockerfile.test`: Container definitions for the app and test runner.

- `docker-compose.yml`: Multi-container orchestration setup.