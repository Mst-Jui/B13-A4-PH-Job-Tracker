
let interviewList = [];
let rejectedList = [];
let currentStatus = "all-filter-btn";

// --- dom Elements ---
const elements = {
  totalCount: document.getElementById("total-count"),
  interviewCount: document.getElementById("interview-count"),
  rejectedCount: document.getElementById("rejected-count"),
  availableJobs: document.getElementById("available-jobs"),
  allCardSection: document.getElementById("all-cards"),
  filterSection: document.getElementById("filtered-section"),
  filterBtns: {
    all: document.getElementById("all-filter-btn"),
    interview: document.getElementById("interview-filter-btn"),
    rejected: document.getElementById("rejected-filter-btn")
  }
};


function init() {
  updateUI();
  setupEventListeners();
}

function updateUI() {
  const totalJobs = elements.allCardSection.children.length;
  
 
  elements.totalCount.innerText = totalJobs;
  elements.interviewCount.innerText = interviewList.length;
  elements.rejectedCount.innerText = rejectedList.length;

  
  if (currentStatus === "all-filter-btn") {
    elements.availableJobs.innerText = `${totalJobs} jobs`;
  } 
  else {
    const list = currentStatus === "interview-filter-btn" ? interviewList : rejectedList;
    elements.availableJobs.innerText = `${list.length} / ${totalJobs} jobs`;
  }
  // let list;
//   if (currentStatus === "interview-filter-btn") {
//   list = interviewList;
// } else {
//   list = rejectedList;
// }
}

function renderFilteredList(list) {
  if (list.length === 0) {
    elements.filterSection.innerHTML = `<p class='text-center py-6 text-[#64748B]'><div class="flex flex-col items-center">
  <img src="jobs.png" alt="img">
  <h3 class="font-bold text-2xl text-[#002C5C]">No jobs available</h3>
  <p class="text-[#64748B]">Check back soon for new job opportunities</p>
</div></p>`;
    return;
  }

  elements.filterSection.innerHTML = list.map(job => `
    <div class="flex justify-between mt-3 bg-white border border-gray-300 rounded-md p-6">
      <div class="left space-y-5">
        <div>
          <p class="company-name text-[18px] font-semibold text-[#002C5C]">${job.companyName}</p>
          <p class="position text-[#64748B]">${job.position}</p>
        </div>
        <div class="flex flex-wrap gap-2 text-[#64748B] text-sm md:text-base">
          <p class="location">${job.location}</p>
          <p class="type">${job.type}</p>
          <p class="salary">${job.salary}</p>
        </div>
        <div>
          <p class="status bg-[#EEF4FF] px-3 py-2 inline-block mb-2 text-[#002C5C]">${job.status}</p>
          <p class="description text-[#323B49]">${job.description}</p>
        </div>
        <div class="flex gap-4">
          <button class="interview-btn text-[#10B981] border border-[#10B981] rounded-md px-4 py-2">INTERVIEW</button>
          <button class="rejected-btn text-[#EF4444] border border-[#EF4444] rounded-md px-4 py-2">REJECTED</button>
        </div>
      </div>
      <div class="delete mt-5 text-gray-400 cursor-pointer"><i class="fa-regular fa-trash-can"></i></div>
    </div>
  `).join('');
}

// --- Event Handlers ---
function setupEventListeners() {
  // Filter Button Toggles
  Object.values(elements.filterBtns).forEach(btn => {
    btn.addEventListener("click", () => {
      currentStatus = btn.id;
      toggleBtnStyles(btn.id);
      handleFiltering();
    });
  });

  // Click Delegate 
  document.querySelector("main").addEventListener("click", (e) => {
    const target = e.target;
    const card = target.closest(".flex.justify-between");
    if (!card) return;

    const jobData = {
      companyName: card.querySelector(".company-name").innerText,
      position: card.querySelector(".position").innerText,
      location: card.querySelector(".location").innerText,
      type: card.querySelector(".type").innerText,
      salary: card.querySelector(".salary").innerText,
      description: card.querySelector(".description").innerText
    };

    if (target.classList.contains("interview-btn")) {
      updateJobStatus(jobData, "Interview", card);
    } else if (target.classList.contains("rejected-btn")) {
      updateJobStatus(jobData, "Rejected", card);
    } else if (target.closest(".delete")) {
      deleteJob(jobData.companyName, card);
    }
  });
}

function toggleBtnStyles(activeId) {
  Object.values(elements.filterBtns).forEach(btn => {
    const isActive = btn.id === activeId;
    btn.classList.toggle("bg-[#3B82F6]", isActive);
    btn.classList.toggle("text-white", isActive);
    btn.classList.toggle("bg-white", !isActive);
    btn.classList.toggle("text-[#64748B]", !isActive);
  });
}

function handleFiltering() {
  const isAll = currentStatus === "all-filter-btn";
  elements.allCardSection.classList.toggle("hidden", !isAll);
  elements.filterSection.classList.toggle("hidden", isAll);

  if (currentStatus === "interview-filter-btn") renderFilteredList(interviewList);
  if (currentStatus === "rejected-filter-btn") renderFilteredList(rejectedList);
  updateUI();
}

function updateJobStatus(data, status, cardElement) {
  data.status = status;
  // Update original card status UI
  cardElement.querySelector(".status").innerText = status;

  if (status === "Interview") {
    if (!interviewList.some(j => j.companyName === data.companyName)) interviewList.push(data);
    rejectedList = rejectedList.filter(j => j.companyName !== data.companyName);
  } else {
    if (!rejectedList.some(j => j.companyName === data.companyName)) rejectedList.push(data);
    interviewList = interviewList.filter(j => j.companyName !== data.companyName);
  }

  handleFiltering();
}

function deleteJob(companyName, cardElement) {
  interviewList = interviewList.filter(j => j.companyName !== companyName);
  rejectedList = rejectedList.filter(j => j.companyName !== companyName);
  cardElement.remove();
  handleFiltering();
}

init();