// Classic Hotel Management - Main JavaScript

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

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const mobileToggle = document.getElementById('mobileMenuToggle');
    
    if (navMenu) {
        navMenu.classList.toggle('active');
        if (mobileToggle) {
            const icon = mobileToggle.querySelector('i');
            icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
        }
    }
}

// Search Functionality
function handleGlobalSearch(query) {
    if (query.length < 2) return;
    
    // Simulate search - in real app, this would call API
    console.log('Searching for:', query);
    
    // Debounce search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 300);
}

function performSearch(query) {
    // Simulate search results
    const results = [
        { type: 'hotel', name: 'Grand Palace Hotel', url: 'hotels.html' },
        { type: 'room', name: 'Deluxe Room', url: 'rooms.html' },
        { type: 'booking', name: 'Booking #1234', url: 'dashboard.html' }
    ];
    
    showToast(`Found ${results.length} results for "${query}"`, 'info');
}

// Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    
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

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone.replace(/\s/g, ''));
}

function validateRequired(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}

// Date Utilities
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function calculateNights(checkIn, checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// Room Filtering
function filterRooms(type) {
    const roomCards = document.querySelectorAll('.room-card');
    
    roomCards.forEach(card => {
        if (type === 'all') {
            card.style.display = 'block';
        } else {
            const roomType = card.getAttribute('data-type');
            card.style.display = roomType === type ? 'block' : 'none';
        }
    });
    
    // Update active button
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        if (btn.textContent.toLowerCase().includes(type) || 
            (type === 'all' && btn.textContent.toLowerCase().includes('all rooms'))) {
            btn.classList.add('btn-primary');
            btn.classList.remove('btn-outline');
        } else if (btn.textContent.toLowerCase().includes('standard') || 
                   btn.textContent.toLowerCase().includes('deluxe') || 
                   btn.textContent.toLowerCase().includes('suite') || 
                   btn.textContent.toLowerCase().includes('presidential')) {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline');
        }
    });
}

// Hotel Search
function searchHotels(query) {
    // Simulate hotel search
    console.log('Searching hotels:', query);
    showToast('Searching hotels...', 'info');
    
    setTimeout(() => {
        showToast('Found 4 hotels matching your criteria', 'success');
    }, 1000);
}

// Booking Summary Update
function updateBookingSummary() {
    const hotel = document.getElementById('hotel');
    const roomType = document.getElementById('roomType');
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const guests = document.getElementById('guests');
    
    if (!hotel || !roomType || !checkIn || !checkOut) return;
    
    // Update summary elements
    const summaryHotelName = document.getElementById('summaryHotelName');
    const summaryRoomType = document.getElementById('summaryRoomType');
    const summaryCheckIn = document.getElementById('summaryCheckIn');
    const summaryCheckOut = document.getElementById('summaryCheckOut');
    const summaryGuests = document.getElementById('summaryGuests');
    
    if (summaryHotelName && hotel.value) {
        summaryHotelName.textContent = hotel.options[hotel.selectedIndex].text.split(' - ')[0];
    }
    
    if (summaryRoomType && roomType.value) {
        summaryRoomType.textContent = roomType.options[roomType.selectedIndex].text;
    }
    
    if (summaryCheckIn && checkIn.value) {
        summaryCheckIn.textContent = formatDate(checkIn.value);
    }
    
    if (summaryCheckOut && checkOut.value) {
        summaryCheckOut.textContent = formatDate(checkOut.value);
    }
    
    if (summaryGuests && guests.value) {
        summaryGuests.textContent = guests.value;
    }
    
    // Calculate pricing
    calculateBookingTotal();
}

function calculateBookingTotal() {
    const roomType = document.getElementById('roomType');
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    
    if (!roomType || !checkIn || !checkOut) return;
    
    // Get room price
    const roomText = roomType.options[roomType.selectedIndex].text;
    const priceMatch = roomText.match(/\$(\d+)/);
    if (!priceMatch) return;
    
    const nightlyRate = parseInt(priceMatch[1]);
    const nights = calculateNights(checkIn.value, checkOut.value);
    const roomTotal = nightlyRate * nights;
    
    // Calculate taxes and fees (15%)
    const taxes = Math.round(roomTotal * 0.15);
    
    // Calculate discount (10% for 3+ nights)
    const discount = nights >= 3 ? Math.round(roomTotal * 0.1) : 0;
    
    const total = roomTotal + taxes - discount;
    
    // Update summary
    updateSummaryElements(roomTotal, taxes, discount, total);
}

function updateSummaryElements(roomTotal, taxes, discount, total) {
    const elements = {
        summaryRoomRate: document.getElementById('summaryRoomRate'),
        summaryTaxes: document.getElementById('summaryTaxes'),
        summaryDiscount: document.getElementById('summaryDiscount'),
        summaryTotal: document.getElementById('summaryTotal'),
        summaryNights: document.getElementById('summaryNights')
    };
    
    if (elements.summaryRoomRate) {
        elements.summaryRoomRate.textContent = `$${roomTotal.toLocaleString()}`;
    }
    
    if (elements.summaryTaxes) {
        elements.summaryTaxes.textContent = `$${taxes.toLocaleString()}`;
    }
    
    if (elements.summaryDiscount) {
        elements.summaryDiscount.textContent = `-$${discount.toLocaleString()}`;
    }
    
    if (elements.summaryTotal) {
        elements.summaryTotal.textContent = `$${total.toLocaleString()}`;
    }
}

// FAQ Toggle
function toggleFAQ(element) {
    const content = element.querySelector('div[style*="display: none"]');
    const icon = element.querySelector('i');
    
    if (content) {
        const isHidden = content.style.display === 'none';
        content.style.display = isHidden ? 'block' : 'none';
        icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    }
}

// Contact Form
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Validate form
    if (!validateRequired(form)) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    const email = formData.get('email');
    if (!validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    showToast('Sending message...', 'info');
    
    setTimeout(() => {
        showToast('Message sent successfully! We\'ll respond within 24 hours.', 'success');
        form.reset();
    }, 1500);
}

// Map Functions
function loadMap() {
    showToast('Loading interactive map...', 'info');
    setTimeout(() => {
        showToast('Map loaded successfully', 'success');
    }, 1000);
}

function showHotels() {
    showToast('Showing hotel locations', 'info');
}

function showOffices() {
    showToast('Showing office locations', 'info');
}

function showAirports() {
    showToast('Showing nearby airports', 'info');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initTheme();
    
    // Set up theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Set up mobile menu toggle
    const mobileToggle = document.getElementById('mobileMenuToggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Set up search forms
    const searchForms = document.querySelectorAll('#searchForm, #hotelSearchForm');
    searchForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = form.querySelector('input[type="text"], #searchDestination')?.value;
            if (query) {
                searchHotels(query);
            }
        });
    });
    
    // Set up booking form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        // Add event listeners for real-time updates
        ['hotel', 'roomType', 'checkIn', 'checkOut', 'guests'].forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('change', updateBookingSummary);
            }
        });
        
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateRequired(bookingForm)) {
                showToast('Processing booking...', 'info');
                setTimeout(() => {
                    showToast('Booking confirmed! Check your email for details.', 'success');
                }, 2000);
            }
        });
    }
    
    // Set up contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Set minimum dates for date inputs
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (input.id === 'checkIn') {
            input.min = today;
        } else if (input.id === 'checkOut') {
            input.min = today;
        }
    });
    
    // Set up room filtering
    const filterButtons = document.querySelectorAll('[onclick*="filterRooms"]');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const type = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            filterRooms(type);
        });
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes toastOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(40px); }
    }
    
    .input-field.error {
        border-color: var(--red) !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
`;
document.head.appendChild(style);
