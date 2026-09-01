/* ==========================================================================
   PestGuard 360 - Customer Portal Dashboard JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initSidebarNav();
  initCalendar();
  initTimeSlots();
  initTechnicianSelector();
  initHistoryFilters();
  initRetreatmentModal();
});

/* 1. Sidebar Nav & Mobile Toggle */
const initSidebarNav = () => {
  const links = document.querySelectorAll('.sidebar-link[data-target]');
  const sections = document.querySelectorAll('.dashboard-section');
  const toggleBtn = document.querySelector('.sidebar-toggle');
  const closeBtn = document.querySelector('.sidebar-close');
  const sidebar = document.querySelector('.dashboard-sidebar');
  const overlay = document.querySelector('.sidebar-overlay');

  const openSidebar = () => {
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeSidebar = () => {
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (toggleBtn) toggleBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const targetId = link.getAttribute('data-target');
      sections.forEach(sec => {
        if (sec.id === targetId) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });
      
      if (window.innerWidth <= 1024) {
        closeSidebar();
      }
    });
  });
};

/* 2. Interactive Calendar Scheduler */
const bookingData = {
  date: '',
  time: '',
  technician: 'Senior Tech Marcus Vance (Certified)',
  serviceType: 'Quarterly Residential Pest Perimeter Protection',
  cost: 'Included in Annual Subscription'
};

const initCalendar = () => {
  const calendarGrid = document.querySelector('.calendar-grid');
  if (!calendarGrid) return;

  calendarGrid.innerHTML = '';

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  daysOfWeek.forEach(day => {
    const el = document.createElement('div');
    el.className = 'calendar-day-header';
    el.textContent = day;
    calendarGrid.appendChild(el);
  });

  for (let i = 0; i < firstDay; i++) {
    const el = document.createElement('div');
    calendarGrid.appendChild(el);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const el = document.createElement('div');
    el.className = 'calendar-day';
    el.textContent = i;
    
    if (i < today.getDate()) {
      el.classList.add('disabled');
    } else {
      el.addEventListener('click', () => {
        document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
        el.classList.add('selected');
        const formattedDate = `${currentMonth + 1}/${i}/${currentYear}`;
        updateBookingSummary('date', formattedDate);
      });
    }

    if (i === today.getDate() + 2) {
      el.classList.add('selected');
      const formattedDate = `${currentMonth + 1}/${i}/${currentYear}`;
      updateBookingSummary('date', formattedDate);
    }

    calendarGrid.appendChild(el);
  }
};

/* 3. Time Slots Selector */
const initTimeSlots = () => {
  const slots = document.querySelectorAll('.time-slot');
  slots.forEach(slot => {
    slot.addEventListener('click', () => {
      slots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      updateBookingSummary('time', slot.textContent.trim());
    });
  });

  if (slots.length > 0) {
    slots[0].classList.add('selected');
    updateBookingSummary('time', slots[0].textContent.trim());
  }
};

/* 4. Certified Technician Selector */
const initTechnicianSelector = () => {
  const cards = document.querySelectorAll('.tech-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const name = card.querySelector('.tech-name').textContent.trim();
      updateBookingSummary('technician', name);
    });
  });
};

/* 5. Update Booking Summary Display */
const updateBookingSummary = (key, value) => {
  bookingData[key] = value;
  
  const dateEl = document.getElementById('summary-date');
  const timeEl = document.getElementById('summary-time');
  const techEl = document.getElementById('summary-tech');
  const confirmBtn = document.getElementById('confirm-booking-btn');

  if (dateEl && bookingData.date) dateEl.textContent = bookingData.date;
  if (timeEl && bookingData.time) timeEl.textContent = bookingData.time;
  if (techEl && bookingData.technician) techEl.textContent = bookingData.technician;

  if (confirmBtn) {
    if (bookingData.date && bookingData.time && bookingData.technician) {
      confirmBtn.disabled = false;
      confirmBtn.classList.remove('disabled');
      confirmBtn.textContent = 'Confirm Recurring Service Visit';
      confirmBtn.style.opacity = '1';
      confirmBtn.style.cursor = 'pointer';
    }
  }
};

const confirmBookingBtn = document.getElementById('confirm-booking-btn');
if (confirmBookingBtn) {
  confirmBookingBtn.addEventListener('click', () => {
    alert(`Service Visit Confirmed!\nDate: ${bookingData.date}\nTime: ${bookingData.time}\nTechnician: ${bookingData.technician}\nStatus: Active Subscription Cover`);
    // Reset or switch view
    const overviewLink = document.querySelector('.sidebar-link[data-target="overview"]');
    if (overviewLink) overviewLink.click();
  });
}

/* 6. Treatment History Filtering */
const initHistoryFilters = () => {
  const searchInput = document.getElementById('history-search');
  const statusFilter = document.getElementById('history-status-filter');
  const tableRows = document.querySelectorAll('#history-table-body tr');

  const filterTable = () => {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const status = statusFilter ? statusFilter.value.toLowerCase() : 'all';

    tableRows.forEach(row => {
      const text = row.textContent.toLowerCase();
      const rowStatus = row.getAttribute('data-status') || '';
      
      const matchesQuery = text.includes(query);
      const matchesStatus = status === 'all' || rowStatus === status;

      if (matchesQuery && matchesStatus) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  };

  if (searchInput) searchInput.addEventListener('input', filterTable);
  if (statusFilter) statusFilter.addEventListener('change', filterTable);
};

/* 7. Re-treatment Request Modal */
const initRetreatmentModal = () => {
  const requestBtns = document.querySelectorAll('.trigger-retreatment');
  requestBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pestType = prompt('Under our Subscription Guarantee, re-treatments are 100% Free!\nPlease state the pest issue (e.g. Ants in kitchen, Wasp nest near patio):');
      if (pestType) {
        alert(`Emergency Re-treatment Requested for: "${pestType}".\nOur team has dispatched an emergency slot within 24 hours. Check your email for dispatch confirmation!`);
      }
    });
  });
};

/* Download PDF Report Simulation */
window.downloadReport = (visitId) => {
  alert(`Downloading Certified Treatment & Inspection Report PDF for Visit #${visitId}...\nChemicals Used: Eco-Guard Pro-Shield 2.0 (EPA Approved, Pet Safe)\nTechnician: Marcus Vance, Master Exterminator.`);
};
