// Dedicated logic for calendar.html (Inaugural Aug 2026 – May 2027 school year)
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Inaugural school term runs August 2026 (2026, 7) through May 2027 (2027, 4), ending before summer break
const MIN_YEAR = 2026;
const MIN_MONTH = 7; // August 2026
const MAX_YEAR = 2027;
const MAX_MONTH = 4; // May 2027

const schoolEvents = [
  // August 2026 (Founding / Opening Month)
  {
    date: "2026-08-13",
    title: "Inaugural Staff Prep Day",
    category: "teacher",
  },
  {
    date: "2026-08-14",
    title: "Inaugural Staff Prep Day",
    category: "teacher",
  },
  {
    date: "2026-08-17",
    title: "First Day of School (Min. Day)",
    category: "academic",
  },
  { date: "2026-08-26", title: "6th Grade Welcome Social", category: "campus" },

  // September 2026
  {
    date: "2026-09-02",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  { date: "2026-09-07", title: "Labor Day (No School)", category: "holiday" },
  {
    date: "2026-09-24",
    title: "Back-to-School Night (6:00 PM)",
    category: "campus",
  },

  // October 2026
  {
    date: "2026-10-07",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  {
    date: "2026-10-12",
    title: "Indigenous Peoples' Day / Staff PD",
    category: "holiday",
  },
  { date: "2026-10-16", title: "End of Quarter 1", category: "academic" },
  {
    date: "2026-10-22",
    title: "Parent Conferences (Min. Day)",
    category: "academic",
  },
  {
    date: "2026-10-23",
    title: "Parent Conferences (Min. Day)",
    category: "academic",
  },
  { date: "2026-10-30", title: "Fall Spirit Day", category: "campus" },

  // November 2026
  {
    date: "2026-11-04",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  {
    date: "2026-11-11",
    title: "Veterans Day (No School)",
    category: "holiday",
  },
  {
    date: "2026-11-25",
    title: "Thanksgiving Break (No School)",
    category: "break",
  },
  {
    date: "2026-11-26",
    title: "Thanksgiving Day (No School)",
    category: "holiday",
  },
  {
    date: "2026-11-27",
    title: "Thanksgiving Break (No School)",
    category: "break",
  },

  // December 2026
  {
    date: "2026-12-02",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  {
    date: "2026-12-10",
    title: "Winter Choir & Band Concert",
    category: "campus",
  },
  {
    date: "2026-12-18",
    title: "End of Semester 1 (Min. Day)",
    category: "academic",
  },
  { date: "2026-12-21", title: "Winter Break Begins", category: "break" },
  { date: "2026-12-22", title: "Winter Break (No School)", category: "break" },
  { date: "2026-12-23", title: "Winter Break (No School)", category: "break" },
  { date: "2026-12-24", title: "Christmas Eve (No School)", category: "break" },
  {
    date: "2026-12-25",
    title: "Christmas Day (No School)",
    category: "holiday",
  },
  { date: "2026-12-28", title: "Winter Break (No School)", category: "break" },
  { date: "2026-12-29", title: "Winter Break (No School)", category: "break" },
  { date: "2026-12-30", title: "Winter Break (No School)", category: "break" },
  {
    date: "2026-12-31",
    title: "New Year's Eve (No School)",
    category: "break",
  },

  // January 2027
  {
    date: "2027-01-01",
    title: "New Year's Day (No School)",
    category: "holiday",
  },
  {
    date: "2027-01-04",
    title: "Classes Resume (Semester 2)",
    category: "academic",
  },
  {
    date: "2027-01-06",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  { date: "2027-01-12", title: "Science Fair Check-In", category: "campus" },
  {
    date: "2027-01-15",
    title: "Teacher Grading Day (No Students)",
    category: "teacher",
  },
  {
    date: "2027-01-18",
    title: "Martin Luther King Jr. Day",
    category: "holiday",
  },
  {
    date: "2027-01-26",
    title: "Winter Art & Tech Showcase",
    category: "campus",
  },

  // February 2027
  {
    date: "2027-02-03",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  {
    date: "2027-02-12",
    title: "Mid-Winter Break (No School)",
    category: "break",
  },
  {
    date: "2027-02-15",
    title: "Presidents' Day (No School)",
    category: "holiday",
  },
  {
    date: "2027-02-24",
    title: "Quarter 3 Progress Reports",
    category: "academic",
  },

  // March 2027
  {
    date: "2027-03-03",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  { date: "2027-03-12", title: "End of Quarter 3", category: "academic" },
  {
    date: "2027-03-19",
    title: "Professional Dev. Day (No Students)",
    category: "teacher",
  },
  { date: "2027-03-22", title: "Spring Break (No School)", category: "break" },
  { date: "2027-03-23", title: "Spring Break (No School)", category: "break" },
  { date: "2027-03-24", title: "Spring Break (No School)", category: "break" },
  { date: "2027-03-25", title: "Spring Break (No School)", category: "break" },
  { date: "2027-03-26", title: "Spring Break (No School)", category: "break" },

  // April 2027
  {
    date: "2027-04-02",
    title: "Spring Holiday (No School)",
    category: "holiday",
  },
  {
    date: "2027-04-07",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  { date: "2027-04-15", title: "Open House (6:00 PM)", category: "campus" },

  // May 2027 (Ends late May before summer break)
  {
    date: "2027-05-05",
    title: "Early Release (1:30 PM)",
    category: "academic",
  },
  { date: "2027-05-14", title: "Spring Music Festival", category: "campus" },
  {
    date: "2027-05-26",
    title: "Last Day of School (Min. Day)",
    category: "academic",
  },
  { date: "2027-05-27", title: "Summer Break Begins", category: "break" },
  {
    date: "2027-05-31",
    title: "Memorial Day (Summer Break)",
    category: "holiday",
  },
];

const categoryLabels = {
  holiday: "Holiday",
  break: "Break / No School",
  teacher: "Teacher Workday",
  academic: "Academic",
  campus: "Campus Life",
};

let currentYear = 2026;
let currentMonth = 11; // December 2026 (0-indexed)
let activeCategory = "all";

const monthLabel = document.getElementById("month-label");
const eventsHeading = document.getElementById("events-heading");
const calGrid = document.getElementById("calendar-grid");
const calList = document.getElementById("calendar-list");
const noEventsMsg = document.getElementById("no-events-msg");
const prevBtn = document.getElementById("prev-month");
const nextBtn = document.getElementById("next-month");

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateNavButtons() {
  if (prevBtn) {
    prevBtn.disabled = currentYear === MIN_YEAR && currentMonth === MIN_MONTH;
  }
  if (nextBtn) {
    nextBtn.disabled = currentYear === MAX_YEAR && currentMonth === MAX_MONTH;
  }
}

function renderCalendar() {
  if (!calGrid || !calList) return;

  updateNavButtons();

  const label = `${monthNames[currentMonth]} ${currentYear}`;
  monthLabel.textContent = label;
  eventsHeading.textContent = `Events in ${label}`;

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  calGrid.innerHTML = "";
  calList.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.className = "cal-day cal-day-empty";
    calGrid.appendChild(empty);
  }

  const monthPrefix = `${currentYear}-${pad(currentMonth + 1)}-`;
  const monthEvents = schoolEvents.filter(
    (ev) =>
      ev.date.startsWith(monthPrefix) &&
      (activeCategory === "all" || ev.category === activeCategory),
  );

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${monthPrefix}${pad(day)}`;
    const cell = document.createElement("div");
    const weekday = new Date(currentYear, currentMonth, day).getDay();
    cell.className =
      weekday === 0 || weekday === 6 ? "cal-day cal-day-weekend" : "cal-day";

    const num = document.createElement("div");
    num.className = "cal-day-num";
    num.textContent = day;
    cell.appendChild(num);

    monthEvents
      .filter((ev) => ev.date === dateStr)
      .forEach((ev) => {
        const pill = document.createElement("div");
        pill.className = `cal-pill pill-${ev.category}`;
        pill.textContent = ev.title;
        cell.appendChild(pill);
      });

    calGrid.appendChild(cell);
  }

  if (monthEvents.length === 0) {
    noEventsMsg.hidden = false;
  } else {
    noEventsMsg.hidden = true;
    monthEvents.forEach((ev) => {
      const li = document.createElement("li");
      li.className = "cal-item";
      const dayNum = parseInt(ev.date.split("-")[2], 10);
      const shortMonth = monthNames[currentMonth].slice(0, 3);
      li.innerHTML = `
        <span class="cal-date">${shortMonth} ${dayNum}</span>
        <div class="cal-info">
          <strong>${ev.title}</strong>
          <span class="cal-tag tag-${ev.category}">${categoryLabels[ev.category]}</span>
        </div>
      `;
      calList.appendChild(li);
    });
  }
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    if (currentYear === MIN_YEAR && currentMonth === MIN_MONTH) return;
    currentMonth -= 1;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear -= 1;
    }
    renderCalendar();
  });

  nextBtn.addEventListener("click", () => {
    if (currentYear === MAX_YEAR && currentMonth === MAX_MONTH) return;
    currentMonth += 1;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear += 1;
    }
    renderCalendar();
  });
}

document.querySelectorAll("[data-cal-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.getAttribute("data-cal-filter");
    document
      .querySelectorAll("[data-cal-filter]")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCalendar();
  });
});

// Bell schedule tab switcher
const schedules = {
  regular: [
    ["Period 1", "8:00 AM", "8:50 AM", "50 min", "Homeroom & Announcements"],
    ["Period 2", "8:55 AM", "9:45 AM", "50 min", "Core / Elective"],
    ["Period 3", "9:50 AM", "10:40 AM", "50 min", "Core / Elective"],
    ["Period 4", "10:45 AM", "11:35 AM", "50 min", "Core / Elective"],
    ["Lunch", "11:35 AM", "12:10 PM", "35 min", "All Grades"],
    ["Period 5", "12:15 PM", "1:05 PM", "50 min", "Core / Elective"],
    ["Period 6", "1:10 PM", "2:00 PM", "50 min", "Core / Elective"],
    ["Period 7", "2:05 PM", "2:55 PM", "50 min", "Study Hall / Dismissal"],
  ],
  early: [
    ["Period 1", "8:00 AM", "8:40 AM", "40 min", "Homeroom & Announcements"],
    ["Period 2", "8:45 AM", "9:25 AM", "40 min", "Core / Elective"],
    ["Period 3", "9:30 AM", "10:10 AM", "40 min", "Core / Elective"],
    ["Period 4", "10:15 AM", "10:55 AM", "40 min", "Core / Elective"],
    ["Lunch", "10:55 AM", "11:25 AM", "30 min", "All Grades"],
    ["Period 5", "11:30 AM", "12:10 PM", "40 min", "Core / Elective"],
    ["Period 6", "12:15 PM", "12:50 PM", "35 min", "Core / Elective"],
    ["Period 7", "12:55 PM", "1:30 PM", "35 min", "Early Dismissal"],
  ],
  minimum: [
    ["Period 1", "8:00 AM", "8:32 AM", "32 min", "Homeroom"],
    ["Period 2", "8:37 AM", "9:09 AM", "32 min", "Core / Elective"],
    ["Period 3", "9:14 AM", "9:46 AM", "32 min", "Core / Elective"],
    ["Period 4", "9:51 AM", "10:23 AM", "32 min", "Core / Elective"],
    ["Period 5", "10:28 AM", "11:00 AM", "32 min", "Core / Elective"],
    ["Period 6", "11:05 AM", "11:37 AM", "32 min", "Core / Elective"],
    [
      "Period 7",
      "11:42 AM",
      "12:15 PM",
      "33 min",
      "Dismissal (Grab & Go Lunch)",
    ],
  ],
};

const scheduleTbody = document.getElementById("schedule-tbody");

function renderSchedule(type) {
  if (!scheduleTbody || !schedules[type]) return;
  scheduleTbody.innerHTML = schedules[type]
    .map(
      ([period, start, end, dur, notes]) =>
        `<tr><td>${period}</td><td>${start}</td><td>${end}</td><td>${dur}</td><td>${notes}</td></tr>`,
    )
    .join("");
}

document.querySelectorAll("[data-schedule]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const type = tab.getAttribute("data-schedule");
    document.querySelectorAll("[data-schedule]").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderSchedule(type);
  });
});

renderCalendar();
renderSchedule("regular");
