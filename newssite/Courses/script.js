// Course Data
const courses = {
  upsc: {
    title: "UPSC CSE (Prelims + Mains)",
    duration: "1 Year",
    desc: "Comprehensive syllabus coverage, strategy guidance, and mentorship.",
    syllabus: ["Polity", "History", "Geography", "Economics", "Environment & Science"]
  },
  optional: {
    title: "Optional Subjects",
    duration: "6 Months",
    desc: "Specialized guidance for optional subjects.",
    syllabus: ["Optional Subject 1", "Optional Subject 2"]
  },
  state: {
    title: "State PSC",
    duration: "1 Year",
    desc: "Preparation for various state public service exams.",
    syllabus: ["State-specific topics", "Practice Tests"]
  },
  foundation: {
    title: "Foundation Course",
    duration: "1 Year",
    desc: "Strong base for beginners in UPSC preparation.",
    syllabus: ["Basics of History", "Polity Basics", "Economics Basics"]
  },
  testseries: {
    title: "Test Series",
    duration: "Ongoing",
    desc: "Regular assessments with feedback and analysis.",
    syllabus: ["Mock Tests", "Previous Year Papers", "Evaluation"]
  }
};

// Get course key from URL
const urlParams = new URLSearchParams(window.location.search);
const courseKey = urlParams.get("course");
const data = courses[courseKey];

// Populate course details
if(data){
  document.getElementById("course-title").innerText = data.title;
  document.getElementById("course-duration").innerText = "Duration: " + data.duration;
  document.getElementById("course-desc").innerText = data.desc;
  document.getElementById("course-syllabus").innerHTML = data.syllabus.map(s => `<li>${s}</li>`).join("");
} else {
  document.getElementById("course-title").innerText = "Course Not Found";
  document.getElementById("course-desc").innerText = "Please go back and select a valid course.";
  document.getElementById("course-syllabus").innerHTML = "";
}

// Enroll Now button click
const enrollBtn = document.querySelector(".btn-primary");
if(enrollBtn){
  enrollBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    // Redirect to main site contact section
    window.location.href = "../index.html#contact"; 
  });
}
