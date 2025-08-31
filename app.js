// MedCare Hospital Management System - JavaScript
class HospitalManagementSystem {
    constructor() {
        this.patients = [];
        this.doctors = [];
        this.appointments = [];
        this.departments = [];
        this.beds = [];
        this.bills = [];
        this.medicalRecords = [];
        this.inventory = [];
        this.staff = [];
        this.activities = [];
        this.notifications = [];

        // Hospital configuration
        this.hospitalInfo = {
            name: "MedCare Hospital",
            address: "123 Health Street, Medical City, MC 12345",
            phone: "+1 (555) MEDCARE",
            email: "info@medcarehospital.com",
            website: "www.medcarehospital.com",
            establishedYear: 1995,
            licenseNumber: "HL-2024-001",
            emergencyNumber: "911"
        };

        this.config = {
            departments: ["Emergency", "Cardiology", "Neurology", "Pediatrics", "Orthopedics", 
                         "General Medicine", "Surgery", "Gynecology", "Oncology", "Psychiatry",
                         "Radiology", "Pathology", "Pharmacy", "ICU", "Anesthesiology"],
            specializations: ["General Medicine", "Cardiology", "Neurology", "Pediatrics", "Orthopedics",
                            "Surgery", "Gynecology", "Dermatology", "Psychiatry", "Radiology",
                            "Pathology", "Anesthesiology", "Emergency Medicine", "Oncology", "Ophthalmology"],
            bloodGroups: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
            bedTypes: ["General", "ICU", "Emergency", "Private", "Semi-Private", "Pediatric"],
            staffRoles: ["Doctor", "Nurse", "Administrator", "Technician", "Support Staff"],
            appointmentTypes: ["Consultation", "Follow-up", "Emergency", "Surgery", "Checkup"],
            paymentMethods: ["Cash", "Credit Card", "Insurance", "Bank Transfer"]
        };

        this.settings = {
            appointmentDuration: 30,
            emergencyWaitTime: 5,
            maxAppointmentsPerDay: 20,
            bedMaintenanceTime: 60,
            inventoryReorderLevel: 10,
            billPaymentDueDays: 30
        };

        this.currentPage = 'dashboard';
        this.charts = {};
        this.currentFilters = {};

        this.init();
    }

    init() {
        this.loadData();
        this.loadSampleData();
        this.bindEvents();
        this.updateDashboard();
        this.populateDropdowns();
        this.showPage('dashboard');
    }

    // Data Management
    loadData() {
        // Load from localStorage
        const savedPatients = localStorage.getItem('hospital_patients');
        const savedDoctors = localStorage.getItem('hospital_doctors');
        const savedAppointments = localStorage.getItem('hospital_appointments');
        const savedBeds = localStorage.getItem('hospital_beds');
        const savedBills = localStorage.getItem('hospital_bills');
        const savedInventory = localStorage.getItem('hospital_inventory');
        const savedStaff = localStorage.getItem('hospital_staff');

        if (savedPatients) this.patients = JSON.parse(savedPatients);
        if (savedDoctors) this.doctors = JSON.parse(savedDoctors);
        if (savedAppointments) this.appointments = JSON.parse(savedAppointments);
        if (savedBeds) this.beds = JSON.parse(savedBeds);
        if (savedBills) this.bills = JSON.parse(savedBills);
        if (savedInventory) this.inventory = JSON.parse(savedInventory);
        if (savedStaff) this.staff = JSON.parse(savedStaff);
    }

    saveData() {
        localStorage.setItem('hospital_patients', JSON.stringify(this.patients));
        localStorage.setItem('hospital_doctors', JSON.stringify(this.doctors));
        localStorage.setItem('hospital_appointments', JSON.stringify(this.appointments));
        localStorage.setItem('hospital_beds', JSON.stringify(this.beds));
        localStorage.setItem('hospital_bills', JSON.stringify(this.bills));
        localStorage.setItem('hospital_inventory', JSON.stringify(this.inventory));
        localStorage.setItem('hospital_staff', JSON.stringify(this.staff));
    }

    loadSampleData() {
        if (this.patients.length === 0) {
            this.patients = [
                {
                    id: 1,
                    patientId: "P001",
                    name: "John Smith",
                    age: 45,
                    gender: "Male",
                    bloodGroup: "A+",
                    phone: "+1-555-0101",
                    address: "123 Main St, City, State 12345",
                    emergencyContact: "+1-555-0102",
                    medicalHistory: "Diabetes, Hypertension",
                    admissionDate: "2024-08-15",
                    status: "admitted"
                },
                {
                    id: 2,
                    patientId: "P002",
                    name: "Sarah Johnson",
                    age: 32,
                    gender: "Female",
                    bloodGroup: "B+",
                    phone: "+1-555-0201",
                    address: "456 Oak Ave, City, State 12346",
                    emergencyContact: "+1-555-0202",
                    medicalHistory: "Asthma",
                    admissionDate: "2024-08-20",
                    status: "active"
                },
                {
                    id: 3,
                    patientId: "P003",
                    name: "Michael Brown",
                    age: 67,
                    gender: "Male",
                    bloodGroup: "O+",
                    phone: "+1-555-0301",
                    address: "789 Pine St, City, State 12347",
                    emergencyContact: "+1-555-0302",
                    medicalHistory: "Heart Disease, High Cholesterol",
                    admissionDate: "2024-08-18",
                    status: "discharged"
                }
            ];
        }

        if (this.doctors.length === 0) {
            this.doctors = [
                {
                    id: 1,
                    doctorId: "D001",
                    name: "Dr. Emily Wilson",
                    specialization: "Cardiology",
                    department: "Cardiology",
                    experience: 15,
                    phone: "+1-555-1001",
                    email: "emily.wilson@medcare.com",
                    schedule: "Mon-Fri: 9:00 AM - 5:00 PM",
                    availability: "available"
                },
                {
                    id: 2,
                    doctorId: "D002",
                    name: "Dr. Robert Davis",
                    specialization: "Neurology",
                    department: "Neurology",
                    experience: 12,
                    phone: "+1-555-1002",
                    email: "robert.davis@medcare.com",
                    schedule: "Mon-Wed-Fri: 10:00 AM - 6:00 PM",
                    availability: "busy"
                },
                {
                    id: 3,
                    doctorId: "D003",
                    name: "Dr. Lisa Chen",
                    specialization: "Pediatrics",
                    department: "Pediatrics",
                    experience: 8,
                    phone: "+1-555-1003",
                    email: "lisa.chen@medcare.com",
                    schedule: "Tue-Thu-Sat: 8:00 AM - 4:00 PM",
                    availability: "available"
                }
            ];
        }

        if (this.appointments.length === 0) {
            this.appointments = [
                {
                    id: 1,
                    appointmentId: "A001",
                    patientId: 1,
                    patientName: "John Smith",
                    doctorId: 1,
                    doctorName: "Dr. Emily Wilson",
                    date: "2024-08-31",
                    time: "10:00",
                    type: "Consultation",
                    duration: 30,
                    status: "scheduled",
                    notes: "Regular checkup"
                },
                {
                    id: 2,
                    appointmentId: "A002",
                    patientId: 2,
                    patientName: "Sarah Johnson",
                    doctorId: 3,
                    doctorName: "Dr. Lisa Chen",
                    date: "2024-08-31",
                    time: "14:00",
                    type: "Follow-up",
                    duration: 30,
                    status: "completed",
                    notes: "Asthma follow-up"
                }
            ];
        }

        if (this.beds.length === 0) {
            this.generateBeds();
        }

        if (this.staff.length === 0) {
            this.staff = [
                {
                    id: 1,
                    staffId: "S001",
                    name: "Jennifer Martinez",
                    role: "Nurse",
                    department: "Emergency",
                    phone: "+1-555-2001",
                    email: "jennifer.martinez@medcare.com",
                    shift: "Day Shift",
                    status: "active"
                },
                {
                    id: 2,
                    staffId: "S002",
                    name: "David Thompson",
                    role: "Technician",
                    department: "Radiology",
                    phone: "+1-555-2002",
                    email: "david.thompson@medcare.com",
                    shift: "Night Shift",
                    status: "active"
                }
            ];
        }

        this.generateActivities();
        this.generateNotifications();
    }

    generateBeds() {
        this.beds = [];
        let bedId = 1;

        this.config.departments.forEach(dept => {
            const bedCount = dept === 'ICU' ? 20 : dept === 'Emergency' ? 15 : 10;

            for (let i = 1; i <= bedCount; i++) {
                this.beds.push({
                    id: bedId++,
                    bedNumber: `${dept.substring(0, 3).toUpperCase()}${i.toString().padStart(2, '0')}`,
                    department: dept,
                    type: dept === 'ICU' ? 'ICU' : dept === 'Emergency' ? 'Emergency' : 'General',
                    status: Math.random() > 0.3 ? 'available' : 'occupied',
                    patientId: Math.random() > 0.3 ? null : Math.floor(Math.random() * 3) + 1,
                    lastCleaned: this.formatDate(new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000))
                });
            }
        });
    }

    generateActivities() {
        this.activities = [
            {
                id: 1,
                type: 'patient',
                title: 'New patient registered',
                description: 'John Smith registered for Cardiology consultation',
                timestamp: new Date(Date.now() - 30 * 60 * 1000),
                icon: 'fa-user-plus'
            },
            {
                id: 2,
                type: 'appointment',
                title: 'Appointment completed',
                description: 'Dr. Lisa Chen completed appointment with Sarah Johnson',
                timestamp: new Date(Date.now() - 60 * 60 * 1000),
                icon: 'fa-check-circle'
            },
            {
                id: 3,
                type: 'emergency',
                title: 'Emergency admission',
                description: 'Critical patient admitted to ICU',
                timestamp: new Date(Date.now() - 90 * 60 * 1000),
                icon: 'fa-ambulance'
            }
        ];
    }

    generateNotifications() {
        this.notifications = [
            {
                id: 1,
                type: 'emergency',
                title: 'Critical Patient Alert',
                message: 'Patient in ICU bed 05 requires immediate attention',
                timestamp: new Date(Date.now() - 15 * 60 * 1000),
                read: false
            },
            {
                id: 2,
                type: 'appointment',
                title: 'Appointment Reminder',
                message: '5 appointments scheduled for today',
                timestamp: new Date(Date.now() - 45 * 60 * 1000),
                read: false
            }
        ];

        this.updateNotificationBadge();
    }

    // Event Binding
    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.getAttribute('data-page');
                this.showPage(page);
            });
        });

        // Menu toggle
        document.getElementById('menuToggle').addEventListener('click', () => {
            this.toggleSidebar();
        });

        // Emergency button
        document.getElementById('emergencyBtn').addEventListener('click', () => {
            this.showEmergencyModal();
        });

        // Global search
        document.getElementById('globalSearch').addEventListener('input', (e) => {
            this.handleGlobalSearch(e.target.value);
        });

        // Form submissions
        this.bindFormEvents();

        // Modal close events
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }

    bindFormEvents() {
        // Patient form
        const patientForm = document.getElementById('addPatientForm');
        if (patientForm) {
            patientForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addPatient(new FormData(e.target));
            });
        }

        // Doctor form
        const doctorForm = document.getElementById('addDoctorForm');
        if (doctorForm) {
            doctorForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addDoctor(new FormData(e.target));
            });
        }

        // Appointment form
        const appointmentForm = document.getElementById('addAppointmentForm');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addAppointment(new FormData(e.target));
            });
        }
    }

    // Navigation
    showPage(page) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Update page content
        document.querySelectorAll('.page-content').forEach(content => {
            content.classList.remove('active');
        });

        const pageElement = document.getElementById(`${page}-page`);
        if (pageElement) {
            pageElement.classList.add('active');
        }

        this.currentPage = page;

        // Load page-specific data
        switch (page) {
            case 'dashboard':
                this.updateDashboard();
                this.setupCharts();
                break;
            case 'patients':
                this.displayPatients();
                break;
            case 'doctors':
                this.displayDoctors();
                break;
            case 'appointments':
                this.displayAppointments();
                break;
            case 'departments':
                this.displayDepartments();
                break;
            case 'beds':
                this.displayBeds();
                break;
            case 'billing':
                this.displayBilling();
                break;
            case 'records':
                this.displayMedicalRecords();
                break;
            case 'inventory':
                this.displayInventory();
                break;
            case 'staff':
                this.displayStaff();
                break;
            case 'reports':
                this.displayReports();
                break;
            case 'settings':
                this.displaySettings();
                break;
        }
    }

    toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('active');
    }

    // Dashboard Functions
    updateDashboard() {
        const totalPatients = this.patients.length;
        const todayAppointments = this.appointments.filter(apt => apt.date === this.formatDate(new Date())).length;
        const availableBeds = this.beds.filter(bed => bed.status === 'available').length;
        const totalDoctors = this.doctors.length;
        const emergencyPatients = this.patients.filter(p => p.status === 'emergency').length;
        const todayRevenue = this.calculateTodayRevenue();

        document.getElementById('totalPatients').textContent = totalPatients;
        document.getElementById('todayAppointments').textContent = todayAppointments;
        document.getElementById('availableBeds').textContent = availableBeds;
        document.getElementById('totalDoctors').textContent = totalDoctors;
        document.getElementById('emergencyPatients').textContent = emergencyPatients;
        document.getElementById('todayRevenue').textContent = `$${todayRevenue.toLocaleString()}`;

        this.updateRecentActivities();
        this.updateDepartmentOverview();
        this.updateEmergencyAlerts();
    }

    calculateTodayRevenue() {
        const today = this.formatDate(new Date());
        return this.bills
            .filter(bill => bill.date === today && bill.status === 'paid')
            .reduce((total, bill) => total + bill.amount, 0);
    }

    updateRecentActivities() {
        const container = document.getElementById('recentActivities');
        if (!container) return;

        container.innerHTML = this.activities.slice(0, 5).map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.type}">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-subtitle">${activity.description}</div>
                </div>
                <div class="activity-time">${this.formatTime(activity.timestamp)}</div>
            </div>
        `).join('');
    }

    updateDepartmentOverview() {
        const container = document.getElementById('departmentList');
        if (!container) return;

        const deptStats = this.config.departments.slice(0, 6).map(dept => {
            const deptBeds = this.beds.filter(bed => bed.department === dept);
            const occupiedBeds = deptBeds.filter(bed => bed.status === 'occupied').length;
            const totalBeds = deptBeds.length;

            return {
                name: dept,
                occupied: occupiedBeds,
                total: totalBeds,
                occupancy: totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0
            };
        });

        container.innerHTML = deptStats.map(dept => `
            <div class="dept-item">
                <div class="dept-info">
                    <div class="dept-name">${dept.name}</div>
                    <div class="dept-stats">${dept.occupied}/${dept.total} beds occupied</div>
                </div>
                <div class="dept-occupancy">${dept.occupancy}%</div>
            </div>
        `).join('');
    }

    updateEmergencyAlerts() {
        const container = document.getElementById('emergencyAlerts');
        const countElement = document.getElementById('alertCount');
        if (!container || !countElement) return;

        const emergencyAlerts = this.notifications.filter(n => n.type === 'emergency' && !n.read);
        countElement.textContent = emergencyAlerts.length;

        container.innerHTML = emergencyAlerts.length > 0 ? 
            emergencyAlerts.map(alert => `
                <div class="alert-item">
                    <div class="alert-content">
                        <div class="alert-title">${alert.title}</div>
                        <div class="alert-message">${alert.message}</div>
                    </div>
                    <div class="alert-time">${this.formatTime(alert.timestamp)}</div>
                </div>
            `).join('') : 
            '<div class="no-data">No emergency alerts</div>';
    }

    // Chart Setup
    setupCharts() {
        this.setupAdmissionChart();
    }

    setupAdmissionChart() {
        const ctx = document.getElementById('admissionChart');
        if (!ctx) return;

        // Generate admission data for the last 7 days
        const days = [];
        const admissions = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            days.push(date.toLocaleDateString('en-US', { weekday: 'short' }));

            // Simulate admission data
            admissions.push(Math.floor(Math.random() * 20) + 5);
        }

        if (this.charts.admission) {
            this.charts.admission.destroy();
        }

        this.charts.admission = new Chart(ctx, {
            type: 'line',
            data: {
                labels: days,
                datasets: [{
                    label: 'Patient Admissions',
                    data: admissions,
                    borderColor: '#0891B2',
                    backgroundColor: 'rgba(8, 145, 178, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 5 }
                    }
                }
            }
        });
    }

    // Patient Management
    displayPatients() {
        this.filterAndDisplayPatients();
    }

    filterAndDisplayPatients() {
        let filteredPatients = [...this.patients];
        const filters = this.currentFilters.patients || {};

        // Apply search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredPatients = filteredPatients.filter(patient => 
                patient.name.toLowerCase().includes(searchTerm) ||
                patient.patientId.toLowerCase().includes(searchTerm) ||
                patient.phone.includes(searchTerm)
            );
        }

        // Apply status filter
        if (filters.status) {
            filteredPatients = filteredPatients.filter(patient => patient.status === filters.status);
        }

        // Apply blood group filter
        if (filters.bloodGroup) {
            filteredPatients = filteredPatients.filter(patient => patient.bloodGroup === filters.bloodGroup);
        }

        this.displayPatientsTable(filteredPatients);
    }

    displayPatientsTable(patients) {
        const tbody = document.getElementById('patientsTableBody');
        if (!tbody) return;

        if (patients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" class="no-data">No patients found</td></tr>';
            return;
        }

        tbody.innerHTML = patients.map(patient => {
            const statusClass = `status-${patient.status}`;
            return `
                <tr>
                    <td>${patient.patientId}</td>
                    <td>${patient.name}</td>
                    <td>${patient.age}</td>
                    <td>${patient.gender}</td>
                    <td>${patient.bloodGroup}</td>
                    <td>${patient.phone}</td>
                    <td>${patient.admissionDate}</td>
                    <td><span class="status-badge ${statusClass}">${patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}</span></td>
                    <td>
                        <button class="action-btn view" onclick="hospital.viewPatientDetails(${patient.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" onclick="hospital.editPatient(${patient.id})" title="Edit Patient">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="hospital.deletePatient(${patient.id})" title="Delete Patient">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Doctor Management
    displayDoctors() {
        this.filterAndDisplayDoctors();
    }

    filterAndDisplayDoctors() {
        let filteredDoctors = [...this.doctors];
        const filters = this.currentFilters.doctors || {};

        // Apply search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredDoctors = filteredDoctors.filter(doctor => 
                doctor.name.toLowerCase().includes(searchTerm) ||
                doctor.doctorId.toLowerCase().includes(searchTerm) ||
                doctor.specialization.toLowerCase().includes(searchTerm)
            );
        }

        // Apply specialization filter
        if (filters.specialization) {
            filteredDoctors = filteredDoctors.filter(doctor => doctor.specialization === filters.specialization);
        }

        // Apply department filter
        if (filters.department) {
            filteredDoctors = filteredDoctors.filter(doctor => doctor.department === filters.department);
        }

        this.displayDoctorsTable(filteredDoctors);
    }

    displayDoctorsTable(doctors) {
        const tbody = document.getElementById('doctorsTableBody');
        if (!tbody) return;

        if (doctors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="no-data">No doctors found</td></tr>';
            return;
        }

        tbody.innerHTML = doctors.map(doctor => {
            const availabilityClass = `status-${doctor.availability === 'available' ? 'active' : 'busy'}`;
            return `
                <tr>
                    <td>${doctor.doctorId}</td>
                    <td>${doctor.name}</td>
                    <td>${doctor.specialization}</td>
                    <td>${doctor.department}</td>
                    <td>${doctor.experience} years</td>
                    <td>${doctor.phone}</td>
                    <td><span class="status-badge ${availabilityClass}">${doctor.availability.charAt(0).toUpperCase() + doctor.availability.slice(1)}</span></td>
                    <td>
                        <button class="action-btn view" onclick="hospital.viewDoctorDetails(${doctor.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" onclick="hospital.editDoctor(${doctor.id})" title="Edit Doctor">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="hospital.deleteDoctor(${doctor.id})" title="Delete Doctor">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Appointment Management
    displayAppointments() {
        this.filterAndDisplayAppointments();
    }

    filterAndDisplayAppointments() {
        let filteredAppointments = [...this.appointments];
        const filters = this.currentFilters.appointments || {};

        // Apply search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredAppointments = filteredAppointments.filter(appointment => 
                appointment.patientName.toLowerCase().includes(searchTerm) ||
                appointment.doctorName.toLowerCase().includes(searchTerm) ||
                appointment.appointmentId.toLowerCase().includes(searchTerm)
            );
        }

        // Apply status filter
        if (filters.status) {
            filteredAppointments = filteredAppointments.filter(appointment => appointment.status === filters.status);
        }

        // Apply date filter
        if (filters.date) {
            filteredAppointments = filteredAppointments.filter(appointment => appointment.date === filters.date);
        }

        this.displayAppointmentsTable(filteredAppointments);
    }

    displayAppointmentsTable(appointments) {
        const tbody = document.getElementById('appointmentsTableBody');
        if (!tbody) return;

        if (appointments.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="no-data">No appointments found</td></tr>';
            return;
        }

        tbody.innerHTML = appointments.map(appointment => {
            const statusClass = `status-${appointment.status}`;
            return `
                <tr>
                    <td>${appointment.appointmentId}</td>
                    <td>${appointment.patientName}</td>
                    <td>${appointment.doctorName}</td>
                    <td>${appointment.date}</td>
                    <td>${appointment.time}</td>
                    <td>${appointment.type}</td>
                    <td><span class="status-badge ${statusClass}">${appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}</span></td>
                    <td>
                        <button class="action-btn view" onclick="hospital.viewAppointmentDetails(${appointment.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" onclick="hospital.editAppointment(${appointment.id})" title="Edit Appointment">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="hospital.deleteAppointment(${appointment.id})" title="Cancel Appointment">
                            <i class="fas fa-times"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }
    // CRUD Operations - Patients
    addPatient(formData) {
        const patientData = {
            id: this.generateId(this.patients),
            patientId: `P${(this.patients.length + 1).toString().padStart(3, '0')}`,
            name: formData.get('name'),
            age: parseInt(formData.get('age')),
            gender: formData.get('gender'),
            bloodGroup: formData.get('bloodGroup'),
            phone: formData.get('phone'),
            address: formData.get('address') || '',
            emergencyContact: formData.get('emergencyContact') || '',
            medicalHistory: formData.get('medicalHistory') || '',
            admissionDate: this.formatDate(new Date()),
            status: 'active'
        };

        this.patients.push(patientData);
        this.saveData();
        this.closeModal('addPatientModal');
        this.showToast('Patient added successfully!', 'success');

        if (this.currentPage === 'patients') {
            this.displayPatients();
        }

        this.updateDashboard();
        this.populateDropdowns();

        // Reset form
        document.getElementById('addPatientForm').reset();
        this.generatePatientId();

        // Add activity
        this.addActivity('patient', 'New patient registered', `${patientData.name} registered for medical care`);
    }

    editPatient(patientId) {
        const patient = this.patients.find(p => p.id === patientId);
        if (!patient) return;

        // Populate form with patient data
        const form = document.getElementById('addPatientForm');
        form.elements.patientId.value = patient.patientId;
        form.elements.name.value = patient.name;
        form.elements.age.value = patient.age;
        form.elements.gender.value = patient.gender;
        form.elements.bloodGroup.value = patient.bloodGroup;
        form.elements.phone.value = patient.phone;
        form.elements.address.value = patient.address || '';
        form.elements.emergencyContact.value = patient.emergencyContact || '';
        form.elements.medicalHistory.value = patient.medicalHistory || '';

        // Change modal title and button
        document.querySelector('#addPatientModal .modal-header h3').textContent = 'Edit Patient';
        document.querySelector('#addPatientModal .modal-footer .btn-primary').textContent = 'Update Patient';

        // Store patient ID for update
        form.dataset.editId = patientId;

        this.showModal('addPatientModal');
    }

    deletePatient(patientId) {
        const patient = this.patients.find(p => p.id === patientId);
        if (!patient) return;

        if (confirm(`Are you sure you want to delete patient "${patient.name}"?`)) {
            this.patients = this.patients.filter(p => p.id !== patientId);
            this.saveData();
            this.showToast('Patient deleted successfully!', 'success');
            this.displayPatients();
            this.updateDashboard();
        }
    }

    viewPatientDetails(patientId) {
        const patient = this.patients.find(p => p.id === patientId);
        if (!patient) return;

        alert(`Patient Details:
Name: ${patient.name}
Patient ID: ${patient.patientId}
Age: ${patient.age}
Gender: ${patient.gender}
Blood Group: ${patient.bloodGroup}
Phone: ${patient.phone}
Address: ${patient.address}
Emergency Contact: ${patient.emergencyContact}
Medical History: ${patient.medicalHistory}
Status: ${patient.status}
Admission Date: ${patient.admissionDate}`);
    }

    // CRUD Operations - Doctors
    addDoctor(formData) {
        const doctorData = {
            id: this.generateId(this.doctors),
            doctorId: `D${(this.doctors.length + 1).toString().padStart(3, '0')}`,
            name: formData.get('name'),
            specialization: formData.get('specialization'),
            department: formData.get('department'),
            experience: parseInt(formData.get('experience')),
            phone: formData.get('phone'),
            email: formData.get('email') || '',
            schedule: formData.get('schedule') || '',
            availability: 'available'
        };

        this.doctors.push(doctorData);
        this.saveData();
        this.closeModal('addDoctorModal');
        this.showToast('Doctor added successfully!', 'success');

        if (this.currentPage === 'doctors') {
            this.displayDoctors();
        }

        this.updateDashboard();
        this.populateDropdowns();

        // Reset form
        document.getElementById('addDoctorForm').reset();
        this.generateDoctorId();
    }

    editDoctor(doctorId) {
        const doctor = this.doctors.find(d => d.id === doctorId);
        if (!doctor) return;

        // Populate form with doctor data
        const form = document.getElementById('addDoctorForm');
        form.elements.doctorId.value = doctor.doctorId;
        form.elements.name.value = doctor.name;
        form.elements.specialization.value = doctor.specialization;
        form.elements.department.value = doctor.department;
        form.elements.experience.value = doctor.experience;
        form.elements.phone.value = doctor.phone;
        form.elements.email.value = doctor.email || '';
        form.elements.schedule.value = doctor.schedule || '';

        // Change modal title and button
        document.querySelector('#addDoctorModal .modal-header h3').textContent = 'Edit Doctor';
        document.querySelector('#addDoctorModal .modal-footer .btn-primary').textContent = 'Update Doctor';

        // Store doctor ID for update
        form.dataset.editId = doctorId;

        this.showModal('addDoctorModal');
    }

    deleteDoctor(doctorId) {
        const doctor = this.doctors.find(d => d.id === doctorId);
        if (!doctor) return;

        if (confirm(`Are you sure you want to delete doctor "${doctor.name}"?`)) {
            this.doctors = this.doctors.filter(d => d.id !== doctorId);
            this.saveData();
            this.showToast('Doctor deleted successfully!', 'success');
            this.displayDoctors();
            this.updateDashboard();
        }
    }

    viewDoctorDetails(doctorId) {
        const doctor = this.doctors.find(d => d.id === doctorId);
        if (!doctor) return;

        alert(`Doctor Details:
Name: ${doctor.name}
Doctor ID: ${doctor.doctorId}
Specialization: ${doctor.specialization}
Department: ${doctor.department}
Experience: ${doctor.experience} years
Phone: ${doctor.phone}
Email: ${doctor.email}
Schedule: ${doctor.schedule}
Availability: ${doctor.availability}`);
    }

    // CRUD Operations - Appointments
    addAppointment(formData) {
        const patientId = parseInt(formData.get('patientId'));
        const doctorId = parseInt(formData.get('doctorId'));
        const patient = this.patients.find(p => p.id === patientId);
        const doctor = this.doctors.find(d => d.id === doctorId);

        if (!patient || !doctor) {
            this.showToast('Invalid patient or doctor selection!', 'error');
            return;
        }

        const appointmentData = {
            id: this.generateId(this.appointments),
            appointmentId: `A${(this.appointments.length + 1).toString().padStart(3, '0')}`,
            patientId: patientId,
            patientName: patient.name,
            doctorId: doctorId,
            doctorName: doctor.name,
            date: formData.get('date'),
            time: formData.get('time'),
            type: formData.get('type'),
            duration: parseInt(formData.get('duration')) || 30,
            status: 'scheduled',
            notes: formData.get('notes') || ''
        };

        this.appointments.push(appointmentData);
        this.saveData();
        this.closeModal('addAppointmentModal');
        this.showToast('Appointment booked successfully!', 'success');

        if (this.currentPage === 'appointments') {
            this.displayAppointments();
        }

        this.updateDashboard();

        // Reset form
        document.getElementById('addAppointmentForm').reset();

        // Add activity
        this.addActivity('appointment', 'New appointment booked', `${patient.name} scheduled with ${doctor.name}`);
    }

    editAppointment(appointmentId) {
        const appointment = this.appointments.find(a => a.id === appointmentId);
        if (!appointment) return;

        // Populate form with appointment data
        const form = document.getElementById('addAppointmentForm');
        form.elements.patientId.value = appointment.patientId;
        form.elements.doctorId.value = appointment.doctorId;
        form.elements.date.value = appointment.date;
        form.elements.time.value = appointment.time;
        form.elements.type.value = appointment.type;
        form.elements.duration.value = appointment.duration;
        form.elements.notes.value = appointment.notes || '';

        // Change modal title and button
        document.querySelector('#addAppointmentModal .modal-header h3').textContent = 'Edit Appointment';
        document.querySelector('#addAppointmentModal .modal-footer .btn-primary').textContent = 'Update Appointment';

        // Store appointment ID for update
        form.dataset.editId = appointmentId;

        this.showModal('addAppointmentModal');
    }

    deleteAppointment(appointmentId) {
        const appointment = this.appointments.find(a => a.id === appointmentId);
        if (!appointment) return;

        if (confirm(`Are you sure you want to cancel this appointment?`)) {
            this.appointments = this.appointments.filter(a => a.id !== appointmentId);
            this.saveData();
            this.showToast('Appointment cancelled successfully!', 'success');
            this.displayAppointments();
            this.updateDashboard();
        }
    }

    viewAppointmentDetails(appointmentId) {
        const appointment = this.appointments.find(a => a.id === appointmentId);
        if (!appointment) return;

        alert(`Appointment Details:
Appointment ID: ${appointment.appointmentId}
Patient: ${appointment.patientName}
Doctor: ${appointment.doctorName}
Date: ${appointment.date}
Time: ${appointment.time}
Type: ${appointment.type}
Duration: ${appointment.duration} minutes
Status: ${appointment.status}
Notes: ${appointment.notes}`);
    }

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';

            // Reset modal content if it's an edit modal
            this.resetModalContent(modalId);
        }
    }

    resetModalContent(modalId) {
        if (modalId === 'addPatientModal') {
            document.querySelector('#addPatientModal .modal-header h3').textContent = 'Add New Patient';
            document.querySelector('#addPatientModal .modal-footer .btn-primary').textContent = 'Add Patient';
            document.getElementById('addPatientForm').removeAttribute('data-edit-id');
            document.getElementById('addPatientForm').reset();
            this.generatePatientId();
        } else if (modalId === 'addDoctorModal') {
            document.querySelector('#addDoctorModal .modal-header h3').textContent = 'Add New Doctor';
            document.querySelector('#addDoctorModal .modal-footer .btn-primary').textContent = 'Add Doctor';
            document.getElementById('addDoctorForm').removeAttribute('data-edit-id');
            document.getElementById('addDoctorForm').reset();
            this.generateDoctorId();
        } else if (modalId === 'addAppointmentModal') {
            document.querySelector('#addAppointmentModal .modal-header h3').textContent = 'Book Appointment';
            document.querySelector('#addAppointmentModal .modal-footer .btn-primary').textContent = 'Book Appointment';
            document.getElementById('addAppointmentForm').removeAttribute('data-edit-id');
            document.getElementById('addAppointmentForm').reset();
        }
    }

    showAddPatientModal() {
        this.generatePatientId();
        this.showModal('addPatientModal');
    }

    showAddDoctorModal() {
        this.generateDoctorId();
        this.showModal('addDoctorModal');
    }

    showAddAppointmentModal() {
        this.showModal('addAppointmentModal');
    }

    showEmergencyModal() {
        this.showModal('emergencyModal');
    }

    // Emergency Handling
    handleEmergency(type) {
        let message = '';
        switch(type) {
            case 'code-red':
                message = 'Code Red alert activated - Cardiac emergency protocol initiated';
                break;
            case 'code-blue':
                message = 'Code Blue alert activated - Respiratory emergency protocol initiated';
                break;
            case 'trauma':
                message = 'Trauma alert activated - Emergency response team notified';
                break;
            case 'fire':
                message = 'Fire alert activated - Evacuation procedures initiated';
                break;
        }

        this.addNotification('emergency', 'Emergency Alert', message);
        this.showToast(message, 'error');
        this.closeModal('emergencyModal');

        // Add to activities
        this.addActivity('emergency', 'Emergency Alert', message);
    }

    // Utility Functions
    generateId(array) {
        return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
    }

    generatePatientId() {
        const nextId = `P${(this.patients.length + 1).toString().padStart(3, '0')}`;
        const patientIdField = document.querySelector('[name="patientId"]');
        if (patientIdField) {
            patientIdField.value = nextId;
        }
    }

    generateDoctorId() {
        const nextId = `D${(this.doctors.length + 1).toString().padStart(3, '0')}`;
        const doctorIdField = document.querySelector('[name="doctorId"]');
        if (doctorIdField) {
            doctorIdField.value = nextId;
        }
    }

    formatDate(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        return date.toISOString().split('T')[0];
    }

    formatTime(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        const now = new Date();
        const diffInMinutes = Math.floor((now - date) / (1000 * 60));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
        return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }

    // Dropdown Population
    populateDropdowns() {
        // Populate specialization filters
        const specializationSelects = document.querySelectorAll('#doctorSpecialization, #specializationFilter');
        specializationSelects.forEach(select => {
            const currentValue = select.value;
            select.innerHTML = select.id === 'specializationFilter' ? 
                '<option value="">All Specializations</option>' : 
                '<option value="">Select Specialization</option>';

            this.config.specializations.forEach(spec => {
                const option = document.createElement('option');
                option.value = spec;
                option.textContent = spec;
                select.appendChild(option);
            });

            if (currentValue) select.value = currentValue;
        });

        // Populate department filters
        const departmentSelects = document.querySelectorAll('#doctorDepartment, #departmentFilter');
        departmentSelects.forEach(select => {
            const currentValue = select.value;
            select.innerHTML = select.id === 'departmentFilter' ? 
                '<option value="">All Departments</option>' : 
                '<option value="">Select Department</option>';

            this.config.departments.forEach(dept => {
                const option = document.createElement('option');
                option.value = dept;
                option.textContent = dept;
                select.appendChild(option);
            });

            if (currentValue) select.value = currentValue;
        });

        // Populate patient and doctor dropdowns for appointments
        this.populateAppointmentDropdowns();
    }

    populateAppointmentDropdowns() {
        const patientSelect = document.getElementById('appointmentPatient');
        const doctorSelect = document.getElementById('appointmentDoctor');

        if (patientSelect) {
            patientSelect.innerHTML = '<option value="">Select Patient</option>';
            this.patients.forEach(patient => {
                const option = document.createElement('option');
                option.value = patient.id;
                option.textContent = `${patient.name} (${patient.patientId})`;
                patientSelect.appendChild(option);
            });
        }

        if (doctorSelect) {
            doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
            this.doctors.forEach(doctor => {
                const option = document.createElement('option');
                option.value = doctor.id;
                option.textContent = `${doctor.name} - ${doctor.specialization}`;
                doctorSelect.appendChild(option);
            });
        }
    }

    // Search and Filter Functions
    handleGlobalSearch(searchTerm) {
        if (!searchTerm.trim()) return;

        // Search across patients, doctors, and appointments
        const patientResults = this.patients.filter(patient => 
            patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.phone.includes(searchTerm)
        );

        const doctorResults = this.doctors.filter(doctor => 
            doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.doctorId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const appointmentResults = this.appointments.filter(appointment => 
            appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            appointment.appointmentId.toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Log search results (could be enhanced with a search results modal)
        console.log('Search Results:', {
            patients: patientResults,
            doctors: doctorResults,
            appointments: appointmentResults
        });
    }

    // Activities and Notifications
    addActivity(type, title, description) {
        const activity = {
            id: this.generateId(this.activities),
            type: type,
            title: title,
            description: description,
            timestamp: new Date(),
            icon: this.getActivityIcon(type)
        };

        this.activities.unshift(activity);

        // Keep only last 50 activities
        if (this.activities.length > 50) {
            this.activities = this.activities.slice(0, 50);
        }

        this.updateRecentActivities();
    }

    getActivityIcon(type) {
        switch(type) {
            case 'patient': return 'fa-user-plus';
            case 'appointment': return 'fa-calendar-check';
            case 'emergency': return 'fa-ambulance';
            case 'discharge': return 'fa-sign-out-alt';
            default: return 'fa-info-circle';
        }
    }

    addNotification(type, title, message) {
        const notification = {
            id: this.generateId(this.notifications),
            type: type,
            title: title,
            message: message,
            timestamp: new Date(),
            read: false
        };

        this.notifications.unshift(notification);
        this.updateNotificationBadge();
        this.updateEmergencyAlerts();
    }

    updateNotificationBadge() {
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            const unreadCount = this.notifications.filter(n => !n.read).length;
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'block' : 'none';
        }
    }

    showNotifications() {
        // Mark all notifications as read
        this.notifications.forEach(n => n.read = true);
        this.updateNotificationBadge();

        // Show notifications (could be enhanced with a modal)
        alert('Notifications:\n' + 
            this.notifications.slice(0, 5).map(n => 
                `${n.title}: ${n.message}`
            ).join('\n\n')
        );
    }

    // Toast Notifications
    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const messageElement = document.getElementById('toastMessage');

        if (toast && messageElement) {
            messageElement.textContent = message;
            toast.className = `toast ${type}`;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }
    }

    closeToast() {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.classList.remove('show');
        }
    }

    // Sorting Functions
    sortPatients(field) {
        this.patients.sort((a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            if (typeof aVal === 'string') {
                return aVal.localeCompare(bVal);
            }

            return aVal - bVal;
        });

        this.displayPatients();
    }

    sortDoctors(field) {
        this.doctors.sort((a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            if (typeof aVal === 'string') {
                return aVal.localeCompare(bVal);
            }

            return aVal - bVal;
        });

        this.displayDoctors();
    }

    sortAppointments(field) {
        this.appointments.sort((a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            if (typeof aVal === 'string') {
                return aVal.localeCompare(bVal);
            }

            return aVal - bVal;
        });

        this.displayAppointments();
    }

    // Export Functions
    exportPatients() {
        const csvContent = this.convertToCSV(this.patients, [
            'patientId', 'name', 'age', 'gender', 'bloodGroup', 'phone', 
            'address', 'emergencyContact', 'medicalHistory', 'admissionDate', 'status'
        ]);
        this.downloadCSV(csvContent, 'hospital-patients.csv');
    }

    exportDoctors() {
        const csvContent = this.convertToCSV(this.doctors, [
            'doctorId', 'name', 'specialization', 'department', 'experience',
            'phone', 'email', 'schedule', 'availability'
        ]);
        this.downloadCSV(csvContent, 'hospital-doctors.csv');
    }

    convertToCSV(data, headers) {
        const csvRows = [];

        // Add headers
        csvRows.push(headers.map(header => `"${header}"`).join(','));

        // Add data rows
        data.forEach(item => {
            const row = headers.map(header => {
                const value = item[header] || '';
                return `"${value.toString().replace(/"/g, '""')}"`;
            });
            csvRows.push(row.join(','));
        });

        return csvRows.join('\n');
    }

    downloadCSV(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();

        this.showToast(`${filename} downloaded successfully!`, 'success');
    }

    // Placeholder functions for other modules
    displayDepartments() {
        console.log('Departments page - to be implemented');
    }

    displayBeds() {
        console.log('Beds page - to be implemented');
    }

    displayBilling() {
        console.log('Billing page - to be implemented');
    }

    displayMedicalRecords() {
        console.log('Medical Records page - to be implemented');
    }

    displayInventory() {
        console.log('Inventory page - to be implemented');
    }

    displayStaff() {
        console.log('Staff page - to be implemented');
    }

    displayReports() {
        console.log('Reports page - to be implemented');
    }

    displaySettings() {
        console.log('Settings page - to be implemented');
    }

    showAppointmentCalendar() {
        this.showToast('Calendar view feature coming soon!', 'info');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.hospital = new HospitalManagementSystem();
});