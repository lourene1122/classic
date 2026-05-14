// Classic Hotel Management - Dashboard JavaScript

// Global Variables
let revenueChart = null;
let roomStatusChart = null;
let currentPage = 'dashboard';

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    const currentUser = JSON.parse(localStorage.getItem('classichotel_current_user'));
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    // Initialize theme
    initTheme();
    
    // Initialize charts
    initializeCharts();
    
    // Load room data
    loadRoomData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update user info
    updateUserInfo(currentUser);
    
    // Start live updates
    startLiveUpdates();
});

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('classichotel-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('classichotel-theme', newTheme);
    updateThemeIcon(newTheme);
    
    showToast(`Switched to ${newTheme} mode`, 'info');
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Page Navigation
function switchPage(page) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(`page-${page}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-page="${page}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
    
    // Update page title and subtitle
    updatePageInfo(page);
    
    currentPage = page;
    
    // Load page-specific data
    loadPageData(page);
}

function updatePageInfo(page) {
    const pageTitle = document.getElementById('pageTitle');
    const pageSubtitle = document.getElementById('pageSubtitle');
    
    const pageData = {
        dashboard: {
            title: 'Dashboard',
            subtitle: 'Welcome back. Here\'s today\'s overview.'
        },
        rooms: {
            title: 'Room Management',
            subtitle: 'Manage hotel rooms and availability.'
        },
        bookings: {
            title: 'Bookings',
            subtitle: 'View and manage guest reservations.'
        },
        guests: {
            title: 'Guest Management',
            subtitle: 'Manage guest information and preferences.'
        },
        housekeeping: {
            title: 'Housekeeping',
            subtitle: 'Track room cleaning and maintenance.'
        },
        staff: {
            title: 'Staff Management',
            subtitle: 'Manage hotel staff and schedules.'
        },
        finance: {
            title: 'Finance',
            subtitle: 'Monitor revenue and financial reports.'
        },
        reports: {
            title: 'Reports',
            subtitle: 'Generate and view detailed reports.'
        },
        settings: {
            title: 'Settings',
            subtitle: 'Configure system preferences.'
        }
    };
    
    if (pageData[page]) {
        if (pageTitle) pageTitle.textContent = pageData[page].title;
        if (pageSubtitle) pageSubtitle.textContent = pageData[page].subtitle;
    }
}

function loadPageData(page) {
    switch(page) {
        case 'rooms':
            loadRoomData();
            break;
        case 'bookings':
            loadBookingData();
            break;
        case 'guests':
            loadGuestData();
            break;
        case 'housekeeping':
            loadHousekeepingData();
            break;
        case 'staff':
            loadStaffData();
            break;
        case 'finance':
            loadFinanceData();
            break;
        case 'reports':
            loadReportsData();
            break;
    }
}

// Chart Initialization
function initializeCharts() {
    initializeRevenueChart();
    initializeRoomStatusChart();
}

function initializeRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(37, 99, 235, 0.3)');
    gradient.addColorStop(1, 'rgba(37, 99, 235, 0.01)');
    
    revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Revenue',
                data: [3200, 4500, 3800, 5200, 4800, 6200, 5500],
                borderColor: '#2563eb',
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2563eb',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: {
                        size: 14,
                        weight: '600'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return 'Revenue: $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 12
                        },
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function initializeRoomStatusChart() {
    const ctx = document.getElementById('roomStatusChart');
    if (!ctx) return;
    
    roomStatusChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Available', 'Occupied', 'Maintenance', 'Cleaning'],
            datasets: [{
                data: [45, 87, 8, 12],
                backgroundColor: [
                    '#10b981',
                    '#ef4444',
                    '#f59e0b',
                    '#2563eb'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + ' rooms';
                        }
                    }
                }
            },
            cutout: '70%'
        }
    });
}

// Room Management
function loadRoomData() {
    const roomGrid = document.getElementById('roomGrid');
    if (!roomGrid) return;
    
    const rooms = generateRoomData();
    
    roomGrid.innerHTML = rooms.map(room => `
        <div class="room-card" data-status="${room.status}" data-type="${room.type}">
            <div class="room-card-header">
                <div>
                    <div class="room-number">${room.number}</div>
                    <div class="room-type">${room.type}</div>
                </div>
                <span class="room-status ${room.status}">${room.status}</span>
            </div>
            <div style="margin-top: 12px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-size: 12px; color: var(--text-muted);">Floor:</span>
                    <span style="font-size: 12px; font-weight: 600;">${room.floor}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-size: 12px; color: var(--text-muted);">Capacity:</span>
                    <span style="font-size: 12px; font-weight: 600;">${room.capacity} Guests</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                    <span style="font-size: 12px; color: var(--text-muted);">Rate:</span>
                    <span style="font-size: 12px; font-weight: 600; color: var(--primary-blue);">$${room.rate}/night</span>
                </div>
                ${room.guest ? `
                    <div style="padding: 8px; background: var(--bg-tertiary); border-radius: 6px; margin-bottom: 12px;">
                        <div style="font-size: 11px; color: var(--text-muted);">Guest</div>
                        <div style="font-size: 12px; font-weight: 600;">${room.guest}</div>
                    </div>
                ` : ''}
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-sm btn-secondary" onclick="viewRoomDetails('${room.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    ${room.status === 'available' ? `
                        <button class="btn btn-sm btn-primary" onclick="checkInRoom('${room.id}')">
                            <i class="fas fa-sign-in-alt"></i>
                        </button>
                    ` : ''}
                    ${room.status === 'occupied' ? `
                        <button class="btn btn-sm btn-secondary" onclick="checkOutRoom('${room.id}')">
                            <i class="fas fa-sign-out-alt"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function generateRoomData() {
    const roomTypes = ['Standard', 'Deluxe', 'Suite', 'Presidential'];
    const statuses = ['available', 'occupied', 'maintenance', 'cleaning'];
    const guests = ['John Smith', 'Sarah Johnson', 'Michael Chen', 'Emma Davis', null, null, null, null];
    
    return Array.from({ length: 12 }, (_, i) => ({
        id: `room-${i + 1}`,
        number: `${Math.floor(Math.random() * 3) + 1}${String(i + 1).padStart(2, '0')}`,
        type: roomTypes[Math.floor(Math.random() * roomTypes.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        floor: Math.floor(Math.random() * 3) + 1,
        capacity: Math.floor(Math.random() * 3) + 1,
        rate: Math.floor(Math.random() * 300) + 150,
        guest: guests[i]
    }));
}

// Room Actions
function viewRoomDetails(roomId) {
    showModal('Room Details', `
        <div style="padding: 20px;">
            <h3 style="margin-bottom: 16px;">Room ${roomId}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Detailed information about this room including amenities, photos, and booking history.
            </p>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="closeModal()">Close</button>
                <button class="btn btn-secondary" onclick="editRoom('${roomId}')">Edit Room</button>
            </div>
        </div>
    `);
}

function checkInRoom(roomId) {
    if (confirm('Check in guest to this room?')) {
        showToast('Checking in guest...', 'info');
        setTimeout(() => {
            showToast('Guest checked in successfully!', 'success');
            loadRoomData(); // Refresh room data
        }, 1500);
    }
}

function checkOutRoom(roomId) {
    if (confirm('Check out guest from this room?')) {
        showToast('Checking out guest...', 'info');
        setTimeout(() => {
            showToast('Guest checked out successfully!', 'success');
            loadRoomData(); // Refresh room data
        }, 1500);
    }
}

function addNewRoom() {
    showModal('Add New Room', `
        <div style="padding: 20px;">
            <form id="addRoomForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Room Number</label>
                        <input type="text" class="input-field" placeholder="e.g., 201" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Room Type</label>
                        <select class="input-field" required>
                            <option value="">Select type</option>
                            <option value="standard">Standard</option>
                            <option value="deluxe">Deluxe</option>
                            <option value="suite">Suite</option>
                            <option value="presidential">Presidential</option>
                        </select>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Floor</label>
                        <input type="number" class="input-field" placeholder="e.g., 2" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Capacity</label>
                        <input type="number" class="input-field" placeholder="e.g., 2" required>
                    </div>
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Rate per Night</label>
                    <input type="number" class="input-field" placeholder="e.g., 250" required>
                </div>
                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="btn btn-primary">Add Room</button>
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        </div>
    `);
    
    // Set up form submission
    document.getElementById('addRoomForm').addEventListener('submit', function(e) {
        e.preventDefault();
        showToast('Adding room...', 'info');
        setTimeout(() => {
            showToast('Room added successfully!', 'success');
            closeModal();
            loadRoomData();
        }, 1500);
    });
}

// Booking Management
function loadBookingData() {
    const bookingsTableBody = document.getElementById('bookingsTableBody');
    if (!bookingsTableBody) return;
    
    const bookings = generateBookingData();
    
    bookingsTableBody.innerHTML = bookings.map(booking => `
        <tr>
            <td><strong>#${booking.id}</strong></td>
            <td>
                <div style="display:flex;align-items:center;gap:8px;">
                    <img src="https://picsum.photos/seed/${booking.guestId}/40/40.jpg" class="avatar" alt="${booking.guest}">
                    <div>
                        <div style="font-weight:500;color:var(--text-primary);">${booking.guest}</div>
                        <div style="font-size:11px;color:var(--text-muted);">${booking.email}</div>
                    </div>
                </div>
            </td>
            <td>${booking.room}</td>
            <td>${booking.checkIn}</td>
            <td>${booking.checkOut}</td>
            <td><span class="badge badge-${booking.statusClass}">${booking.status}</span></td>
            <td style="font-weight:600;color:var(--primary-blue);">$${booking.total}</td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="viewBookingDetails('${booking.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editBookingDetails('${booking.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateBookingData() {
    const guests = ['John Smith', 'Sarah Johnson', 'Michael Chen', 'Emma Davis', 'Robert Wilson'];
    const rooms = ['Deluxe 201', 'Suite 305', 'Standard 102', 'Deluxe 208', 'Suite 312'];
    const statuses = ['Confirmed', 'Pending', 'Checked In', 'Checked Out', 'Cancelled'];
    const statusClasses = ['success', 'warning', 'info', 'secondary', 'danger'];
    
    return Array.from({ length: 10 }, (_, i) => ({
        id: `BK${String(1000 + i).padStart(4, '0')}`,
        guest: guests[i % guests.length],
        email: guests[i % guests.length].toLowerCase().replace(' ', '.') + '@email.com',
        guestId: `guest-${i + 1}`,
        room: rooms[i % rooms.length],
        checkIn: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        checkOut: new Date(Date.now() + (Math.random() * 30 + 1) * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: statuses[i % statuses.length],
        statusClass: statusClasses[i % statusClasses.length],
        total: Math.floor(Math.random() * 2000) + 500
    }));
}

function viewBooking(bookingId) {
    showModal('Booking Details', `
        <div style="padding: 20px;">
            <h3 style="margin-bottom: 16px;">Booking #${bookingId}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Complete booking information including guest details, room assignment, and payment status.
            </p>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="closeModal()">Close</button>
                <button class="btn btn-secondary" onclick="editBooking('${bookingId}')">Edit Booking</button>
            </div>
        </div>
    `);
}

function editBooking(bookingId) {
    showToast('Opening booking editor...', 'info');
}

function checkoutGuest(bookingId) {
    if (confirm('Check out this guest?')) {
        showToast('Processing checkout...', 'info');
        setTimeout(() => {
            showToast('Guest checked out successfully!', 'success');
        }, 1500);
    }
}

// Guest Management
function loadGuestData() {
    const guestsTableBody = document.getElementById('guestsTableBody');
    if (!guestsTableBody) return;
    
    const guests = generateGuestData();
    
    guestsTableBody.innerHTML = guests.map(guest => `
        <tr>
            <td>
                <div style="display:flex;align-items:center;gap:8px;">
                    <img src="https://picsum.photos/seed/${guest.id}/40/40.jpg" class="avatar" alt="${guest.name}">
                    <div>
                        <div style="font-weight:500;color:var(--text-primary);">${guest.name}</div>
                        <div style="font-size:11px;color:var(--text-muted);">${guest.email}</div>
                    </div>
                </div>
            </td>
            <td>${guest.phone}</td>
            <td><span class="badge ${guest.membership === 'VIP' ? 'badge-warning' : 'badge-secondary'}">${guest.membership}</span></td>
            <td>${guest.totalStays}</td>
            <td>${guest.lastVisit}</td>
            <td><span class="badge badge-${guest.status === 'current' ? 'success' : 'secondary'}">${guest.status}</span></td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="viewGuestDetails('${guest.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editGuest('${guest.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateGuestData() {
    const names = ['John Smith', 'Sarah Johnson', 'Michael Chen', 'Emma Davis', 'Robert Wilson', 'Lisa Anderson'];
    const memberships = ['Regular', 'Gold', 'VIP', 'Regular', 'Gold', 'VIP'];
    const statuses = ['current', 'past', 'current', 'past', 'current', 'past'];
    
    return names.map((name, i) => ({
        id: `guest-${i + 1}`,
        name: name,
        email: name.toLowerCase().replace(' ', '.') + '@email.com',
        phone: `+1 555-${String(100 + i).padStart(3, '0')}-${String(1000 + i * 123).padStart(4, '0')}`,
        membership: memberships[i],
        totalStays: Math.floor(Math.random() * 20) + 1,
        lastVisit: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: statuses[i]
    }));
}

// Housekeeping Management
function loadHousekeepingData() {
    loadCleaningTasks();
    loadHousekeepingStaff();
}

function loadCleaningTasks() {
    const cleaningTasksGrid = document.getElementById('cleaningTasksGrid');
    if (!cleaningTasksGrid) return;
    
    const tasks = generateCleaningTasks();
    
    cleaningTasksGrid.innerHTML = tasks.map(task => `
        <div class="card" style="padding:16px;">
            <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px;">
                <div>
                    <div style="font-weight:600;color:var(--text-primary);">${task.room}</div>
                    <div style="font-size:12px;color:var(--text-muted);">${task.type}</div>
                </div>
                <span class="room-status ${task.priority}">${task.priority}</span>
            </div>
            <div style="margin-bottom:12px;">
                <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">Assigned to: ${task.staff}</div>
                <div style="font-size:12px;color:var(--text-muted);">Due: ${task.dueTime}</div>
            </div>
            <div style="display:flex;gap:8px;">
                <button class="btn btn-sm btn-secondary" onclick="markTaskComplete('${task.id}')">
                    <i class="fas fa-check"></i> Complete
                </button>
                <button class="btn btn-sm btn-secondary" onclick="reassignTask('${task.id}')">
                    <i class="fas fa-user-plus"></i> Reassign
                </button>
            </div>
        </div>
    `).join('');
}

function generateCleaningTasks() {
    const rooms = ['101', '205', '308', '112', '219', '303', '401', '115'];
    const types = ['Standard Clean', 'Deep Clean', 'Maintenance Check', 'Turnover Service'];
    const priorities = ['high', 'medium', 'low'];
    const staff = ['Maria Garcia', 'John Smith', 'Lisa Chen', 'Robert Johnson'];
    
    return rooms.map((room, i) => ({
        id: `task-${i + 1}`,
        room: `Room ${room}`,
        type: types[i % types.length],
        priority: priorities[i % priorities.length],
        staff: staff[i % staff.length],
        dueTime: `${10 + i}:00 AM`
    }));
}

function loadHousekeepingStaff() {
    const housekeepingStaffTable = document.getElementById('housekeepingStaffTable');
    if (!housekeepingStaffTable) return;
    
    const staff = generateHousekeepingStaff();
    
    housekeepingStaffTable.innerHTML = staff.map(member => `
        <tr>
            <td>
                <div style="display:flex;align-items:center;gap:8px;">
                    <img src="https://picsum.photos/seed/${member.id}/40/40.jpg" class="avatar" alt="${member.name}">
                    <div style="font-weight:500;color:var(--text-primary);">${member.name}</div>
                </div>
            </td>
            <td>${member.shift}</td>
            <td>${member.assignedRooms}</td>
            <td>${member.completed}</td>
            <td><span class="badge badge-${member.status === 'active' ? 'success' : 'secondary'}">${member.status}</span></td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="viewStaffSchedule('${member.id}')">
                        <i class="fas fa-calendar"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="contactStaff('${member.id}')">
                        <i class="fas fa-phone"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateHousekeepingStaff() {
    const names = ['Maria Garcia', 'John Smith', 'Lisa Chen', 'Robert Johnson'];
    return names.map((name, i) => ({
        id: `staff-${i + 1}`,
        name: name,
        shift: i % 2 === 0 ? 'Day Shift' : 'Night Shift',
        assignedRooms: Math.floor(Math.random() * 8) + 5,
        completed: Math.floor(Math.random() * 6) + 2,
        status: 'active'
    }));
}

// Staff Management
function loadStaffData() {
    const staffTableBody = document.getElementById('staffTableBody');
    if (!staffTableBody) return;
    
    const staff = generateStaffData();
    
    staffTableBody.innerHTML = staff.map(member => `
        <tr>
            <td>
                <div style="display:flex;align-items:center;gap:8px;">
                    <img src="https://picsum.photos/seed/${member.id}/40/40.jpg" class="avatar" alt="${member.name}">
                    <div>
                        <div style="font-weight:500;color:var(--text-primary);">${member.name}</div>
                        <div style="font-size:11px;color:var(--text-muted);">ID: ${member.employeeId}</div>
                    </div>
                </div>
            </td>
            <td>${member.department}</td>
            <td>${member.position}</td>
            <td>${member.shift}</td>
            <td><span class="badge badge-${member.status === 'on-duty' ? 'success' : 'secondary'}">${member.status}</span></td>
            <td>${member.contact}</td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="viewStaffProfile('${member.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editStaff('${member.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateStaffData() {
    const departments = ['Front Desk', 'Housekeeping', 'Restaurant', 'Maintenance', 'Security'];
    const positions = ['Manager', 'Supervisor', 'Staff', 'Coordinator', 'Specialist'];
    const shifts = ['Day Shift', 'Night Shift', 'Flexible'];
    const statuses = ['on-duty', 'off-duty', 'on-leave'];
    
    return Array.from({ length: 10 }, (_, i) => ({
        id: `employee-${i + 1}`,
        name: `Employee ${i + 1}`,
        employeeId: `EMP${String(1000 + i).padStart(4, '0')}`,
        department: departments[i % departments.length],
        position: positions[i % positions.length],
        shift: shifts[i % shifts.length],
        status: statuses[i % statuses.length],
        contact: `+1 555-${String(200 + i).padStart(3, '0')}-${String(1000 + i * 456).padStart(4, '0')}`
    }));
}

// Finance Management
function loadFinanceData() {
    loadFinanceChart();
    loadTransactions();
}

function loadFinanceChart() {
    const ctx = document.getElementById('financeChart');
    if (!ctx) return;
    
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
    gradient.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
    
    if (window.financeChart) {
        window.financeChart.destroy();
    }
    
    window.financeChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Revenue',
                data: [12000, 15000, 13500, 18000],
                borderColor: '#10b981',
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }, {
                label: 'Expenses',
                data: [8000, 9500, 8200, 11000],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function loadTransactions() {
    const transactionsTableBody = document.getElementById('transactionsTableBody');
    if (!transactionsTableBody) return;
    
    const transactions = generateTransactionData();
    
    transactionsTableBody.innerHTML = transactions.map(transaction => `
        <tr>
            <td>${transaction.date}</td>
            <td>${transaction.description}</td>
            <td>${transaction.category}</td>
            <td><span class="badge badge-${transaction.type === 'income' ? 'success' : 'danger'}">${transaction.type}</span></td>
            <td style="color:var(--${transaction.type === 'income' ? 'green' : 'red'});font-weight:600;">
                ${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toLocaleString()}
            </td>
            <td><span class="badge badge-${transaction.status === 'completed' ? 'success' : 'warning'}">${transaction.status}</span></td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="viewTransaction('${transaction.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="downloadReceipt('${transaction.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateTransactionData() {
    const descriptions = ['Room Booking - 201', 'Restaurant Sales', 'Maintenance Supplies', 'Staff Salaries', 'Laundry Service'];
    const categories = ['Rooms', 'Restaurant', 'Operations', 'Payroll', 'Services'];
    const types = ['income', 'expense'];
    const statuses = ['completed', 'pending'];
    
    return Array.from({ length: 10 }, (_, i) => ({
        id: `txn-${i + 1}`,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        description: descriptions[i % descriptions.length],
        category: categories[i % categories.length],
        type: types[i % 2 === 0 ? 0 : 1],
        amount: Math.floor(Math.random() * 5000) + 500,
        status: statuses[i % statuses.length]
    }));
}

// Reports Management
function loadReportsData() {
    loadScheduledReports();
    loadReportHistory();
}

function loadScheduledReports() {
    const scheduledReportsTable = document.getElementById('scheduledReportsTable');
    if (!scheduledReportsTable) return;
    
    const reports = generateScheduledReports();
    
    scheduledReportsTable.innerHTML = reports.map(report => `
        <tr>
            <td>${report.name}</td>
            <td>${report.type}</td>
            <td>${report.frequency}</td>
            <td>${report.lastGenerated}</td>
            <td>${report.nextRun}</td>
            <td><span class="badge badge-${report.status === 'active' ? 'success' : 'secondary'}">${report.status}</span></td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="runReportNow('${report.id}')">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editScheduledReport('${report.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateScheduledReports() {
    const names = ['Daily Occupancy', 'Weekly Revenue', 'Monthly Guest Analytics', 'Staff Performance'];
    const types = ['Occupancy', 'Revenue', 'Guests', 'Staff'];
    const frequencies = ['Daily', 'Weekly', 'Monthly', 'Monthly'];
    
    return names.map((name, i) => ({
        id: `report-${i + 1}`,
        name: name,
        type: types[i],
        frequency: frequencies[i],
        lastGenerated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        nextRun: new Date(Date.now() + Math.random() * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: 'active'
    }));
}

function loadReportHistory() {
    const reportHistoryTable = document.getElementById('reportHistoryTable');
    if (!reportHistoryTable) return;
    
    const history = generateReportHistory();
    
    reportHistoryTable.innerHTML = history.map(report => `
        <tr>
            <td>${report.name}</td>
            <td>${report.generated}</td>
            <td>${report.generatedBy}</td>
            <td><span class="badge badge-secondary">${report.format}</span></td>
            <td>${report.size}</td>
            <td>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="downloadReport('${report.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="viewReport('${report.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateReportHistory() {
    const names = ['Occupancy Report', 'Revenue Summary', 'Guest Analytics', 'Staff Performance'];
    const formats = ['PDF', 'Excel', 'CSV', 'PDF'];
    
    return Array.from({ length: 8 }, (_, i) => ({
        id: `history-${i + 1}`,
        name: names[i % names.length],
        generated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        generatedBy: 'Victoria Hale',
        format: formats[i % formats.length],
        size: `${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 9)}MB`
    }));
}

// Action Functions for All Pages
function createNewBooking() {
    showModal('Create New Booking', `
        <div style="padding: 20px;">
            <form id="newBookingForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Guest Name</label>
                        <input type="text" class="input-field" placeholder="Enter guest name" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Email</label>
                        <input type="email" class="input-field" placeholder="guest@email.com" required>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Check-in Date</label>
                        <input type="date" class="input-field" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Check-out Date</label>
                        <input type="date" class="input-field" required>
                    </div>
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Room Type</label>
                    <select class="input-field" required>
                        <option value="">Select room type</option>
                        <option value="standard">Standard</option>
                        <option value="deluxe">Deluxe</option>
                        <option value="suite">Suite</option>
                        <option value="presidential">Presidential</option>
                    </select>
                </div>
                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="btn btn-primary">Create Booking</button>
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        </div>
    `);
    
    document.getElementById('newBookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        showToast('Creating booking...', 'info');
        setTimeout(() => {
            showToast('Booking created successfully!', 'success');
            closeModal();
            loadBookingData();
        }, 1500);
    });
}

function addNewGuest() {
    showModal('Add New Guest', `
        <div style="padding: 20px;">
            <form id="newGuestForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">First Name</label>
                        <input type="text" class="input-field" placeholder="John" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Last Name</label>
                        <input type="text" class="input-field" placeholder="Smith" required>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Email</label>
                        <input type="email" class="input-field" placeholder="john.smith@email.com" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Phone</label>
                        <input type="tel" class="input-field" placeholder="+1 555-000-0000" required>
                    </div>
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Membership Level</label>
                    <select class="input-field" required>
                        <option value="regular">Regular</option>
                        <option value="gold">Gold</option>
                        <option value="vip">VIP</option>
                    </select>
                </div>
                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="btn btn-primary">Add Guest</button>
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        </div>
    `);
}

function assignCleaningTask() {
    showToast('Opening task assignment interface...', 'info');
}

function addNewStaff() {
    showModal('Add New Staff Member', `
        <div style="padding: 20px;">
            <form id="newStaffForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Full Name</label>
                        <input type="text" class="input-field" placeholder="Enter full name" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Email</label>
                        <input type="email" class="input-field" placeholder="staff@hotel.com" required>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Department</label>
                        <select class="input-field" required>
                            <option value="">Select department</option>
                            <option value="front-desk">Front Desk</option>
                            <option value="housekeeping">Housekeeping</option>
                            <option value="restaurant">Restaurant</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="security">Security</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Position</label>
                        <input type="text" class="input-field" placeholder="Job title" required>
                    </div>
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Shift</label>
                    <select class="input-field" required>
                        <option value="day">Day Shift</option>
                        <option value="night">Night Shift</option>
                        <option value="flexible">Flexible</option>
                    </select>
                </div>
                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="btn btn-primary">Add Staff</button>
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        </div>
    `);
}

function generateInvoice() {
    showToast('Opening invoice generator...', 'info');
}

function generateCustomReport() {
    showModal('Generate Custom Report', `
        <div style="padding: 20px;">
            <form id="customReportForm">
                <div style="margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Report Type</label>
                    <select class="input-field" required>
                        <option value="">Select report type</option>
                        <option value="occupancy">Occupancy Report</option>
                        <option value="revenue">Revenue Report</option>
                        <option value="guests">Guest Analytics</option>
                        <option value="staff">Staff Performance</option>
                    </select>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Start Date</label>
                        <input type="date" class="input-field" required>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">End Date</label>
                        <input type="date" class="input-field" required>
                    </div>
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display: block; margin-bottom: 4px; font-size: 12px; font-weight: 600;">Format</label>
                    <select class="input-field" required>
                        <option value="pdf">PDF</option>
                        <option value="excel">Excel</option>
                        <option value="csv">CSV</option>
                    </select>
                </div>
                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="btn btn-primary">Generate Report</button>
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                </div>
            </form>
        </div>
    `);
}

// Filter and Search Functions
function searchBookings(query) {
    showToast(`Searching bookings for "${query}"...`, 'info');
}

function filterBookingsByStatus(status) {
    showToast(`Filtering bookings by status: ${status || 'All'}`, 'info');
}

function filterBookingsByDate(dateRange) {
    showToast(`Filtering bookings by date range: ${dateRange || 'All'}`, 'info');
}

function resetBookingFilters() {
    showToast('Booking filters reset', 'info');
}

function searchGuests(query) {
    showToast(`Searching guests for "${query}"...`, 'info');
}

function filterGuestsByStatus(status) {
    showToast(`Filtering guests by status: ${status || 'All'}`, 'info');
}

function resetGuestFilters() {
    showToast('Guest filters reset', 'info');
}

function searchStaff(query) {
    showToast(`Searching staff for "${query}"...`, 'info');
}

function exportStaffList() {
    showToast('Exporting staff list...', 'info');
}

function exportFinancialReport() {
    showToast('Exporting financial report...', 'info');
}

function viewAllTransactions() {
    showToast('Loading all transactions...', 'info');
}

function updateFinanceChart(period) {
    if (!window.financeChart) return;
    
    const data = {
        week: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            revenue: [12000, 15000, 13500, 18000],
            expenses: [8000, 9500, 8200, 11000]
        },
        month: {
            labels: Array.from({length: 30}, (_, i) => i + 1),
            revenue: Array.from({length: 30}, () => Math.floor(Math.random() * 2000) + 1000),
            expenses: Array.from({length: 30}, () => Math.floor(Math.random() * 1500) + 500)
        },
        year: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            revenue: [45000, 52000, 48000, 61000, 58000, 72000, 68000, 75000, 71000, 78000, 82000, 85000],
            expenses: [32000, 38000, 35000, 42000, 40000, 48000, 45000, 51000, 48000, 52000, 55000, 58000]
        }
    };
    
    window.financeChart.data.labels = data[period].labels;
    window.financeChart.data.datasets[0].data = data[period].revenue;
    window.financeChart.data.datasets[1].data = data[period].expenses;
    window.financeChart.update();
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function generateReport(type) {
    showToast(`Generating ${type} report...`, 'info');
}

function scheduleNewReport() {
    showToast('Opening report scheduler...', 'info');
}

function refreshReportHistory() {
    showToast('Refreshing report history...', 'info');
}

function refreshCleaningSchedule() {
    showToast('Refreshing cleaning schedule...', 'info');
    loadCleaningTasks();
}

function viewStaffSchedule(staffId) {
    showToast(`Viewing schedule for staff ${staffId}...`, 'info');
}

function contactStaff(staffId) {
    showToast(`Contacting staff ${staffId}...`, 'info');
}

function markTaskComplete(taskId) {
    if (confirm('Mark this task as complete?')) {
        showToast('Marking task as complete...', 'info');
        setTimeout(() => {
            showToast('Task completed successfully!', 'success');
            loadCleaningTasks();
        }, 1500);
    }
}

function reassignTask(taskId) {
    showToast('Reassigning task...', 'info');
}

function viewGuestDetails(guestId) {
    showModal('Guest Details', `
        <div style="padding: 20px;">
            <h3 style="margin-bottom: 16px;">Guest Information</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Detailed guest profile including booking history, preferences, and loyalty status.
            </p>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="closeModal()">Close</button>
                <button class="btn btn-secondary" onclick="editGuest('${guestId}')">Edit Guest</button>
            </div>
        </div>
    `);
}

function editGuest(guestId) {
    showToast(`Editing guest ${guestId}...`, 'info');
}

function viewBookingDetails(bookingId) {
    showModal('Booking Details', `
        <div style="padding: 20px;">
            <h3 style="margin-bottom: 16px;">Booking #${bookingId}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Complete booking information including guest details, room assignment, and payment status.
            </p>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="closeModal()">Close</button>
                <button class="btn btn-secondary" onclick="editBookingDetails('${bookingId}')">Edit Booking</button>
            </div>
        </div>
    `);
}

function editBookingDetails(bookingId) {
    showToast(`Editing booking ${bookingId}...`, 'info');
}

function viewStaffProfile(staffId) {
    showModal('Staff Profile', `
        <div style="padding: 20px;">
            <h3 style="margin-bottom: 16px;">Staff Profile</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Complete staff information including employment details, schedule, and performance metrics.
            </p>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="closeModal()">Close</button>
                <button class="btn btn-secondary" onclick="editStaff('${staffId}')">Edit Staff</button>
            </div>
        </div>
    `);
}

function editStaff(staffId) {
    showToast(`Editing staff ${staffId}...`, 'info');
}

function viewTransaction(transactionId) {
    showModal('Transaction Details', `
        <div style="padding: 20px;">
            <h3 style="margin-bottom: 16px;">Transaction #${transactionId}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Complete transaction details including payment method, status, and related booking information.
            </p>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="closeModal()">Close</button>
                <button class="btn btn-secondary" onclick="downloadReceipt('${transactionId}')">Download Receipt</button>
            </div>
        </div>
    `);
}

function downloadReceipt(transactionId) {
    showToast(`Downloading receipt for transaction ${transactionId}...`, 'info');
}

function runReportNow(reportId) {
    showToast(`Running report ${reportId}...`, 'info');
}

function editScheduledReport(reportId) {
    showToast(`Editing scheduled report ${reportId}...`, 'info');
}

function downloadReport(reportId) {
    showToast(`Downloading report ${reportId}...`, 'info');
}

function viewReport(reportId) {
    showToast(`Viewing report ${reportId}...`, 'info');
}

// Quick Actions
function quickAction(action) {
    switch(action) {
        case 'newBooking':
            createNewBooking();
            break;
        case 'checkIn':
            showToast('Opening check-in interface...', 'info');
            break;
        case 'checkOut':
            showToast('Opening check-out interface...', 'info');
            break;
        case 'housekeeping':
            switchPage('housekeeping');
            break;
    }
}

// Chart Updates
function updateRevenueChart(period) {
    if (!revenueChart) return;
    
    const data = {
        week: [3200, 4500, 3800, 5200, 4800, 6200, 5500],
        month: [12000, 15000, 13500, 18000, 16500, 22000, 19500, 21000, 18500, 20000, 23000, 21500, 24000, 22000, 19500, 21000, 18500, 20000, 23000, 21500, 24000, 22000, 19500, 21000, 18500, 20000, 23000, 21500, 24000],
        year: [150000, 165000, 180000, 175000, 190000, 185000, 200000, 195000, 210000, 205000, 220000, 215000]
    };
    
    const labels = {
        week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        month: Array.from({length: 30}, (_, i) => i + 1),
        year: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    };
    
    revenueChart.data.datasets[0].data = data[period];
    revenueChart.data.labels = labels[period];
    revenueChart.update();
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function refreshRoomStatus() {
    showToast('Refreshing room status...', 'info');
    setTimeout(() => {
        // Update chart with new random data
        if (roomStatusChart) {
            const newData = [
                Math.floor(Math.random() * 20) + 35,
                Math.floor(Math.random() * 20) + 75,
                Math.floor(Math.random() * 5) + 5,
                Math.floor(Math.random() * 5) + 8
            ];
            roomStatusChart.data.datasets[0].data = newData;
            roomStatusChart.update();
        }
        showToast('Room status updated!', 'success');
    }, 1000);
}

// Search and Filter
function handleGlobalSearch(query) {
    if (query.length < 2) return;
    
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
        showToast(`Searching for "${query}"...`, 'info');
        // Implement search logic here
    }, 300);
}

function filterRooms(query) {
    const roomCards = document.querySelectorAll('.room-card');
    let visibleCount = 0;
    
    roomCards.forEach(card => {
        const roomNumber = card.querySelector('.room-number')?.textContent.toLowerCase() || '';
        const roomType = card.querySelector('.room-type')?.textContent.toLowerCase() || '';
        
        if (roomNumber.includes(query.toLowerCase()) || roomType.includes(query.toLowerCase())) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    showToast(`Showing ${visibleCount} rooms`, 'info');
}

function filterByStatus(status) {
    const roomCards = document.querySelectorAll('.room-card');
    let visibleCount = 0;
    
    roomCards.forEach(card => {
        if (!status || card.getAttribute('data-status') === status) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    showToast(`Showing ${visibleCount} rooms`, 'info');
}

function filterByFloor(floor) {
    const roomCards = document.querySelectorAll('.room-card');
    let visibleCount = 0;
    
    roomCards.forEach(card => {
        // In a real app, you'd have floor data in the room card
        if (!floor) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            // Simulate floor filtering
            const roomNumber = card.querySelector('.room-number')?.textContent || '';
            if (roomNumber.startsWith(floor)) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        }
    });
    
    showToast(`Showing ${visibleCount} rooms`, 'info');
}

function resetRoomFilters() {
    const roomCards = document.querySelectorAll('.room-card');
    roomCards.forEach(card => {
        card.style.display = 'block';
    });
    
    // Reset filter controls
    document.querySelectorAll('input[type="text"], select').forEach(input => {
        input.value = '';
    });
    
    showToast('Filters reset', 'info');
}

// Modal Management
function showModal(title, content) {
    const overlay = document.getElementById('modalOverlay');
    const modalBox = document.getElementById('modalBox');
    
    if (overlay && modalBox) {
        modalBox.innerHTML = `
            <div style="padding: 24px;">
                <h2 style="margin-bottom: 20px; color: var(--text-primary);">${title}</h2>
                ${content}
            </div>
        `;
        
        overlay.classList.add('show');
    }
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    if (overlay) {
        overlay.classList.remove('show');
    }
}

// Notifications
function clearNotifications() {
    showToast('Notifications cleared', 'success');
    // In a real app, this would clear the notification count
}

// User Management
function updateUserInfo(user) {
    const userElements = document.querySelectorAll('.avatar');
    userElements.forEach(element => {
        if (element.src.includes('picsum')) {
            // Keep default avatar for now
        }
    });
    
    // Update user name in sidebar
    const userNameElement = document.querySelector('.sidebar .font-weight-600');
    if (userNameElement) {
        userNameElement.textContent = `${user.firstName} ${user.lastName}`;
    }
}

function doLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('classichotel_current_user');
        showToast('Logging out...', 'info');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}

// Live Updates
function startLiveUpdates() {
    // Simulate live updates every 30 seconds
    setInterval(() => {
        updateLiveStats();
    }, 30000);
}

function updateLiveStats() {
    // Update random stats to simulate live data
    const stats = document.querySelectorAll('.stat-card div[style*="font-size: 28px"]');
    stats.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        const change = Math.floor(Math.random() * 10) - 5;
        const newValue = Math.max(0, currentValue + change);
        stat.textContent = stat.textContent.replace(/\d+/, newValue);
    });
}

// Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = getToastIcon(type);
    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, duration);
}

function getToastIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Mobile sidebar toggle
    const mobileToggle = document.getElementById('mobileToggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleSidebar);
    }
    
    // Modal close on overlay click
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Escape to close modal
        if (e.key === 'Escape') {
            closeModal();
        }
        
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('globalSearch');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });
}

// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes toastOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(40px); }
    }
`;
document.head.appendChild(style);
