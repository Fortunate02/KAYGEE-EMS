// --- JOB DATA FOR VIEW DETAILS MODAL ---
const jobs = {
  paramedic: {
    category: "EMERGENCY MEDICAL SERVICES",
    title: "Emergency Care Practitioner / Paramedic",
    location: "📍 Phalaborwa, Limpopo",
    type: "🕒 Full-Time / As Advertised",
    salary: "💰 To Be Discussed",
    deadline: "📅 Application Deadline: As Advertised",
    desc: "We are seeking a qualified Emergency Care Practitioner / Paramedic to provide advanced emergency medical care in Phalaborwa and surrounding communities.",
    reqs: ["HPCSA registered as ECP / Paramedic", "Valid PDP and driver's licence", "Minimum 2 years EMS experience", "BLS, ACLS, PALS advantageous"],
    benefits: ["Respond to emergency calls", "Provide advanced life support", "Ensure ambulance readiness", "Complete patient report forms"]
  },
  assistant: {
    category: "EMERGENCY MEDICAL SERVICES",
    title: "Ambulance Emergency Assistant",
    location: "📍 Phalaborwa, Limpopo",
    type: "🕒 Full-Time / As Advertised",
    salary: "💰 To Be Discussed",
    deadline: "📅 Application Deadline: As Advertised",
    desc: "We are seeking a dedicated Ambulance Emergency Assistant to support emergency medical operations.",
    reqs: ["HPCSA registered as AEA", "Valid PDP and driver's licence", "First Aid / BLS certificate"],
    benefits: ["Assist Paramedic on scene", "Basic life support", "Patient transport", "Equipment checks"]
  },
  driver: {
    category: "TRANSPORT OPERATIONS",
    title: "Ambulance Driver",
    location: "📍 Phalaborwa, Limpopo",
    type: "🕒 Full-Time / As Advertised",
    salary: "💰 To Be Discussed",
    deadline: "📅 Application Deadline: As Advertised",
    desc: "We are seeking a reliable Ambulance Driver to ensure safe and timely patient transport.",
    reqs: ["Valid Code 10 / C1 driver's licence + PDP", "Minimum 2 years driving experience", "Clean driving record"],
    benefits: ["Safe patient transport", "Vehicle inspection", "Assist crew with patients", "Maintain vehicle cleanliness"]
  },
  dispatcher: {
    category: "DISPATCH & OPERATIONS",
    title: "EMS Dispatch Operator",
    location: "📍 Phalaborwa, Limpopo",
    type: "🕒 Full-Time / As Advertised",
    salary: "💰 To Be Discussed",
    deadline: "📅 Application Deadline: As Advertised",
    desc: "Coordinate emergency calls and dispatch ambulances efficiently.",
    reqs: ["Matric", "Computer literacy", "Good communication skills", "Dispatch experience advantageous"],
    benefits: ["Answer emergency calls", "Dispatch nearest ambulance", "Track fleet", "Communicate with hospitals"]
  },
  technician: {
    category: "FLEET MANAGEMENT",
    title: "Fleet Maintenance Technician",
    location: "📍 Phalaborwa, Limpopo",
    type: "🕒 Full-Time / As Advertised",
    salary: "💰 To Be Discussed",
    deadline: "📅 Application Deadline: As Advertised",
    desc: "Maintain and service KAYGEE EMS fleet to ensure roadworthiness.",
    reqs: ["Trade Certificate / Diesel Mechanic", "2 years experience", "Valid driver's licence"],
    benefits: ["Service and repair ambulances", "Preventative maintenance", "Logbook management", "Emergency repairs"]
  },
  administrator: {
    category: "ADMINISTRATION",
    title: "EMS Administrative Officer",
    location: "📍 Phalaborwa, Limpopo",
    type: "🕒 Full-Time / As Advertised",
    salary: "💰 To Be Discussed",
    deadline: "📅 Application Deadline: As Advertised",
    desc: "Provide administrative support to EMS operations.",
    reqs: ["Matric + Admin Diploma advantageous", "Computer literacy (Word, Excel)", "Good filing and communication"],
    benefits: ["Manage patient files", "Data capturing", "Reception duties", "Assist with reports"]
  }
};

function openJobModal(key) {
  const job = jobs[key];
  if (!job) return;
  document.getElementById('jobCategory').textContent = job.category;
  document.getElementById('jobTitle').textContent = job.title;
  document.getElementById('jobLocation').textContent = job.location;
  document.getElementById('jobType').textContent = job.type;
  document.getElementById('jobSalary').textContent = job.salary;
  document.getElementById('jobDeadline').textContent = job.deadline;
  document.getElementById('jobDescription').textContent = job.desc;
  document.getElementById('jobRequirements').innerHTML = job.reqs.map(r => `<li>${r}</li>`).join('');
  document.getElementById('jobBenefits').innerHTML = job.benefits.map(r => `<li>${r}</li>`).join('');
  document.getElementById('modalApplyBtn').onclick = () => { closeModal(); openApplication(job.title); };
  document.getElementById('jobModal').style.display = 'flex';
  document.body.style.overflow = 'hidden'; // lock background
  // reset scroll to top every time it opens
  document.querySelector('#jobModal .modal-content').scrollTop = 0;
}
function closeModal() {
  document.getElementById('jobModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function openApplication(jobTitle) {
  document.getElementById('applyTitle').textContent = jobTitle;
  document.getElementById('positionInput').value = jobTitle;
  document.getElementById('applyModal').style.display = 'flex';
  document.body.style.overflow = 'hidden'; // lock background
  document.querySelector('#applyModal .modal-content').scrollTop = 0;
}
function closeApplyModal() {
  document.getElementById('applyModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside the white box
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', e => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });
});

// --- APPLY MODAL ---
const docs = ["Curriculum Vitae (CV)", "ID / Identity Document", "Driver's Licence", "Trade Certificate", "Matric Certificate", "Qualification / Degree", "Other Supporting Documents"];
const uploadsDiv = document.getElementById('uploads');
if (uploadsDiv) {
  docs.forEach((doc, i) => {
    uploadsDiv.innerHTML += `
      <div style="display:flex; justify-content:space-between; margin:14px 0 6px; font-size:13px; font-weight:700;">
        <span>${doc}</span><span style="color:#999; font-weight:400; font-size:11px;">Optional</span>
      </div>
      <label style="display:flex; justify-content:center; padding:12px; border:1px dashed #ddd; border-radius:8px; cursor:pointer; font-size:13px; background:#fff;">
        <input type="file" name="${doc}" accept=".pdf" style="display:none;" onchange="handleFile(this, ${i})">
        <span>⬆ Click to upload PDF</span>
      </label>
      <div id="file-${i}" style="font-size:12px; color:green; text-align:center; margin-top:4px;"></div>`;
  });
}

function handleFile(input, i) {
  const file = input.files[0];
  const label = document.getElementById(`file-${i}`);
  if (!file) return;
  if (file.type !== 'application/pdf') { alert('Only PDF allowed'); input.value=''; return; }
  if (file.size > 5*1024*1024) { alert('File must be max 5MB'); input.value=''; return; }
  label.textContent = '✓ ' + file.name;
}

function openApplication(jobTitle) {
  document.getElementById('applyTitle').textContent = jobTitle;
  document.getElementById('positionInput').value = jobTitle;
  document.getElementById('applyModal').style.display = 'flex';
}
function closeApplyModal() { document.getElementById('applyModal').style.display = 'none'; }

const cover = document.getElementById('coverLetter');
if (cover) {
  cover.addEventListener('input', () => {
    document.getElementById('charCount').textContent = cover.value.length;
  });
}

// Show sending message
const form = document.getElementById('applyForm');
if (form) {
  form.addEventListener('submit', () => {
    document.getElementById('formMsg').style.display = 'block';
    document.getElementById('submitBtn').textContent = 'SENDING...';
    document.getElementById('submitBtn').disabled = true;
  });
}

// Success message if redirected back
if (window.location.search.includes('success=true')) {
  alert('Application submitted successfully! We will contact you.');
}