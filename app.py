from flask import Flask, request, jsonify, render_template_string
import heapq
import json
from datetime import datetime

app = Flask(__name__)

class Patient:
    def __init__(self, name, age, priority, symptoms):
        self.name = name
        self.age = age
        self.priority = int(priority)
        self.symptoms = symptoms
        self.timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.id = hash(f"{name}{age}{self.timestamp}")
    
    def __lt__(self, other):
        return self.priority < other.priority
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'age': self.age,
            'priority': str(self.priority),
            'symptoms': self.symptoms,
            'timestamp': self.timestamp
        }

class AppointmentQueue:
    def __init__(self):
        self.queue = []
        self.current_patient = None
    
    def add_patient(self, patient):
        heapq.heappush(self.queue, patient)
    
    def get_next_patient(self):
        if self.queue:
            self.current_patient = heapq.heappop(self.queue)
            return self.current_patient
        return None
    
    def get_queue_list(self):
        return sorted([patient.to_dict() for patient in self.queue], key=lambda x: int(x['priority']))
    
    def get_current_patient(self):
        return self.current_patient.to_dict() if self.current_patient else None

# Global queue instance
appointment_queue = AppointmentQueue()

@app.route('/')
def index():
    with open('index.html', 'r') as f:
        return f.read()

@app.route('/style.css')
def style():
    with open('style.css', 'r') as f:
        return f.read(), 200, {'Content-Type': 'text/css'}

@app.route('/script.js')
def script():
    with open('script.js', 'r') as f:
        return f.read(), 200, {'Content-Type': 'application/javascript'}

@app.route('/book_appointment', methods=['POST'])
def book_appointment():
    try:
        data = request.get_json()
        patient = Patient(
            name=data['name'],
            age=data['age'],
            priority=data['priority'],
            symptoms=data['symptoms']
        )
        appointment_queue.add_patient(patient)
        return jsonify({'status': 'success', 'message': 'Appointment booked successfully'})
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 400

@app.route('/get_queue', methods=['GET'])
def get_queue():
    return jsonify({
        'queue': appointment_queue.get_queue_list(),
        'current_patient': appointment_queue.get_current_patient()
    })

@app.route('/next_patient', methods=['POST'])
def next_patient():
    patient = appointment_queue.get_next_patient()
    if patient:
        return jsonify({
            'status': 'success',
            'patient': patient.to_dict()
        })
    else:
        return jsonify({
            'status': 'error',
            'message': 'No patients in queue'
        }), 404

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    print("Doctor Appointment System Starting...")
    print(f"Server running on port {port}")
    app.run(debug=False, host='0.0.0.0', port=port)