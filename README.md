# Doctor Appointment & Priority Queue System

A simple web-based appointment system that uses a priority queue to manage patient appointments based on urgency.

## Features

- **Priority-based Queue**: Emergency (1) > Urgent (2) > Normal (3)
- **Real-time Updates**: Queue updates automatically
- **Patient Management**: Book appointments and call next patient
- **Visual Priority Indicators**: Color-coded priority levels

## Priority Levels

1. **Emergency (Red)**: Critical cases requiring immediate attention
2. **Urgent (Yellow)**: Cases that need prompt care
3. **Normal (Green)**: Regular appointments

## How to Run

### Method 1: With Python Backend (Full Functionality)

1. Install Python dependencies:
   ```
   pip install -r requirements.txt
   ```

2. Run the Flask server:
   ```
   python app.py
   ```

3. Open http://localhost:5000 in your browser

### Method 2: Frontend Only (Demo Mode)

Simply open `index.html` in your browser. The system will use local storage for demonstration.

## System Architecture

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Python Flask with heapq for priority queue
- **Data Structure**: Min-heap for efficient priority queue operations

## Usage

1. Fill out the appointment form with patient details
2. Select appropriate priority level
3. Click "Book Appointment"
4. Use "Call Next Patient" to serve the highest priority patient
5. Current patient and queue status are displayed in real-time