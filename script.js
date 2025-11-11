class AppointmentSystem {
    constructor() {
        this.currentPatient = null;
        this.initializeEventListeners();
        this.loadQueue();
    }

    initializeEventListeners() {
        document.getElementById('appointmentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.bookAppointment();
        });

        document.getElementById('nextPatient').addEventListener('click', () => {
            this.callNextPatient();
        });

        document.getElementById('refreshQueue').addEventListener('click', () => {
            this.loadQueue();
        });
    }

    async bookAppointment() {
        const formData = {
            name: document.getElementById('patientName').value,
            age: document.getElementById('patientAge').value,
            priority: document.getElementById('priority').value,
            symptoms: document.getElementById('symptoms').value
        };

        try {
            const response = await fetch('/book_appointment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                document.getElementById('appointmentForm').reset();
                this.loadQueue();
                alert('Appointment booked successfully!');
            } else {
                alert('Error booking appointment');
            }
        } catch (error) {
            // Fallback for demo without backend
            this.addToLocalQueue(formData);
            document.getElementById('appointmentForm').reset();
            this.loadQueue();
            alert('Appointment booked successfully!');
        }
    }

    addToLocalQueue(patient) {
        let queue = JSON.parse(localStorage.getItem('appointmentQueue') || '[]');
        patient.id = Date.now();
        patient.timestamp = new Date().toLocaleString();
        queue.push(patient);
        
        // Sort by priority (1 = highest, 3 = lowest)
        queue.sort((a, b) => a.priority - b.priority);
        
        localStorage.setItem('appointmentQueue', JSON.stringify(queue));
    }

    async loadQueue() {
        try {
            const response = await fetch('/get_queue');
            if (response.ok) {
                const data = await response.json();
                this.displayQueue(data.queue);
                this.displayCurrentPatient(data.current_patient);
            }
        } catch (error) {
            // Fallback for demo without backend
            const queue = JSON.parse(localStorage.getItem('appointmentQueue') || '[]');
            const currentPatient = JSON.parse(localStorage.getItem('currentPatient') || 'null');
            this.displayQueue(queue);
            this.displayCurrentPatient(currentPatient);
        }
    }

    async callNextPatient() {
        try {
            const response = await fetch('/next_patient', {
                method: 'POST'
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayCurrentPatient(data.patient);
                this.loadQueue();
            }
        } catch (error) {
            // Fallback for demo without backend
            let queue = JSON.parse(localStorage.getItem('appointmentQueue') || '[]');
            if (queue.length > 0) {
                const nextPatient = queue.shift();
                localStorage.setItem('currentPatient', JSON.stringify(nextPatient));
                localStorage.setItem('appointmentQueue', JSON.stringify(queue));
                this.displayCurrentPatient(nextPatient);
                this.loadQueue();
            } else {
                alert('No patients in queue');
            }
        }
    }

    displayQueue(queue) {
        const queueList = document.getElementById('queueList');
        
        if (queue.length === 0) {
            queueList.innerHTML = '<div class="empty-queue">No patients in queue</div>';
            return;
        }

        queueList.innerHTML = queue.map((patient, index) => `
            <div class="patient-card priority-${patient.priority}">
                <div class="patient-info">
                    <div class="patient-details">
                        <h4>${patient.name} (Age: ${patient.age})</h4>
                        <p><strong>Symptoms:</strong> ${patient.symptoms}</p>
                        <p><strong>Booked:</strong> ${patient.timestamp || 'Just now'}</p>
                    </div>
                    <div class="priority-badge">
                        ${this.getPriorityText(patient.priority)}
                    </div>
                </div>
            </div>
        `).join('');
    }

    displayCurrentPatient(patient) {
        const currentPatientDiv = document.getElementById('currentPatient');
        
        if (patient) {
            currentPatientDiv.innerHTML = `
                <h3>${patient.name} (Age: ${patient.age})</h3>
                <p><strong>Priority:</strong> ${this.getPriorityText(patient.priority)}</p>
                <p><strong>Symptoms:</strong> ${patient.symptoms}</p>
            `;
        } else {
            currentPatientDiv.innerHTML = 'No patient currently being served';
        }
    }

    getPriorityText(priority) {
        switch(priority) {
            case '1': return 'Emergency';
            case '2': return 'Urgent';
            case '3': return 'Normal';
            default: return 'Unknown';
        }
    }
}

// Initialize the system when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AppointmentSystem();
});