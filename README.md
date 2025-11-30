******#Cloud-Based-Real-Time-Data-Analytics-Dashboard-Project******

This project delivers a cloud-native, real-time analytics platform built on Microsoft Azure that processes high-velocity industrial data streams with sub-05-second latency. By leveraging cutting-edge serverless architecture and real-time processing capabilities, we bridge the gap between data generation and actionable insights.

**System Components**


**Frontend Layer**


*•	Technology:* React 18 with JavaScript

*•	Key Libraries:*


o	Recharts for data visualization

o	Axios for API communication

o	Lucide React for icons

*•	Features:* Real-time dashboard, multiple chart types, responsive design


**Backend Layer**


*•	Technology:* Python Flask

*•	Key Libraries:*


o	Azure Storage Blob SDK for cloud integration

o	Flask-CORS for cross-origin requests

*•	Features:* RESTful API, data processing, Azure integration


***Cloud Services***


*•	Azure Blob Storage:* Data persistence and storage

*•	Azure Stream Analytics* - For real-time data processing

*•	Azure Event Hubs* - For data ingestion from sensors

*•	Azure IoT Hub* - For IoT device management

*•	Azure SignalR* - Enables real-time bidirectional communication

*•	Configuration:* Storage account mydashboardstorage123, container processed-data


**Data Simulation Engine**


*•	Algorithm:* Mathematical modeling with sine waves and random variations

*•	Patterns:* Natural temperature fluctuations with realistic sensor noise

*•	Classification:* Automatic status (NORMAL/WARNING/CRITICAL) based on thresholds


 
***Requirements Specification***


**Functional Requirements**

*•	Real-time Data API:* Provide live sensor data with 3-second updates

*•	Data Persistence:* Store and retrieve data from Azure Blob Storage

*•	Dashboard Visualization:* Display data through multiple chart types (Bar, Line, Pie)

*•	Status Classification:* Automatic categorization (NORMAL/WARNING/CRITICAL)

*•	Health Monitoring:* System health check endpoints


**Non-Functional Requirements**


*•	Performance:* API response time < 200ms, dashboard render < 500ms

*•	Scalability:* Support 100+ concurrent sensor simulations

*•	Reliability:* 99% uptime with graceful error handling

*•	Maintainability:* Modular code structure with comprehensive documentation


**Security Requirements**


*•	Data Encryption:* Azure Blob Storage encryption at rest and in transit

*•	API Security:* Input validation and error handling

*•	Access Control:* Secure connection strings and storage access policies

***Technology Stack & Components***

**Frontend Component**

*•	Framework:* React 18

*•	State Management:* React Hooks (useState, useEffect)

*•	HTTP Client:* Axios for API communication

*•	Charts:* Recharts library

*•	Styling:* CSS3 with responsive design

**Backend Component**

*•	Framework:* Python Flask

*•	Cloud Integration:* Azure Storage Blob SDK

*•	API Design:* RESTful principles

*•	Error Handling:* Comprehensive exception management


**Cloud Infrastructure**


*•	Storage:* Azure Blob Storage

*•	Data Format:* JSON for interoperability

*•	Security:* Azure security best practices


**Development Tools**


*•	Version Control:* Git with GitHub

*•	Code Quality:* ESLint, Flake8

*•	Documentation:* Comprehensive docstrings and README


***Data Flow***


1.	Frontend Request → React components initiate data fetch

2.	API Call → Axios calls Flask backend endpoints

3.	Data Processing → Flask processes and enhances sensor data

4.	Cloud Integration → Azure Blob Storage for data persistence

5.	Response → JSON data returned to frontend for visualization


**Real-time Updates**


•	Auto-refresh every 3 seconds using React useEffect

•	WebSocket-ready architecture for future enhancements

•	Efficient state management to prevent unnecessary re-renders


***Dependencies***


*Backend Dependencies*

python

***requirements.txt***

flask==2.3.3

azure-storage-blob==12.19.0

flask-cors==4.0.0

python-dotenv==1.0.0

Frontend Dependencies

json

{

  "react": "^18.2.0",
  
  "react-dom": "^18.2.0",
  
  "recharts": "^2.8.0",
  
  "axios": "^1.5.0",
  
  "lucide-react": "^0.263.1"
  
}


**Development Dependencies**


•	Node.js 16+ for frontend development

•	Python 3.8+ for backend development

•	Azure Account for cloud services

•	Git for version control


**Test Cases & Validation**


**Test Case 1: API Endpoint Responsiveness**

*Objective:* Verify backend API functionality and performance

Steps:

1.	Start Flask backend server

2.	Call /api/sensor-data endpoint using Postman

3.	Measure response time

4.	Validate JSON data structure

5.	Verify data content and formatting


*Expected Result:*

•	Response time under 200ms

•	Proper JSON format with sensor data

•	Correct status classification


*Actual Result:*

PASS - Average response time: 150ms, valid data structure

*Test Case 2: Frontend Dashboard Rendering*

*Objective:* Verify React dashboard loads and displays data correctly

Steps:

1.	Start React development server

2.	Access dashboard in web browser

3.	Verify all chart components render

4.	Check real-time data updates

5.	Test responsive design on different screen sizes

*Expected Result:*

•	Dashboard loads within 500ms

•	All charts display correctly

•	Data updates every 3 seconds

•	Responsive on mobile and desktop


*Actual Result:*


PASS - Dashboard functional with smooth updates

*Test Case 3: Azure Integration Test*

*Objective:* Validate cloud storage integration and data persistence

Steps:

1.	Configure Azure connection strings

2.	Test blob storage read/write operations

3.	Verify data format consistency

4.	Test error handling for connection issues

5.	Validate security configurations


*Expected Result:*


•	Successful Azure connectivity

•	Accurate data storage and retrieval

•	Proper error handling for network issues

*Actual Result:*

PASS - Azure integration working with fallback mechanisms


*Test Case 4: Data Simulation Accuracy*


*Objective:* Verify realistic sensor data generation

Steps:

1.	Run data simulation algorithm

2.	Analyze generated data patterns

3.	Verify mathematical model accuracy

4.	Test status classification logic

5.	Validate random variation implementation


*Expected Result:*


•	Realistic temperature patterns

•	Proper status classification

•	Natural data fluctuations


*Actual Result:*

PASS - Realistic data simulation with accurate classification


*Test Case 5: Error Handling & Resilience*


*Objective:* Verify system stability under error conditions

Steps:

1.	Simulate Azure connection failure

2.	Test invalid API requests

3.	Verify frontend error boundaries

4.	Check graceful degradation

5.	Validate error messaging


*Expected Result:*

•	System remains stable during errors

•	User-friendly error messages

•	Proper fallback mechanisms

*Actual Result:*


PASS - Robust error handling with graceful degradation


***Installation & Setup***

Prerequisites

•	Node.js 16+ and npm

•	Python 3.8+

•	Azure account with Blob Storage

•	Git

Backend Setup

bash

cd backend

pip install -r requirements.txt

python app.py

Frontend Setup

bash

cd frontend

npm install

npm start



***Architecture Diagram***





<img width="561" height="201" alt="Azure System Archecture drawio" src="https://github.com/user-attachments/assets/691b1242-75a5-4ee4-9c6d-47eb9dd7a595" />





***Use Case Diagram***




<img width="412" height="624" alt="Copy of UML Azure drawio" src="https://github.com/user-attachments/assets/440fae11-992d-412c-9219-4d6189846302" />




