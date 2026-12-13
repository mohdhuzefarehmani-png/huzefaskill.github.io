const courseData = {
    webdev: {
        title: "Full Stack Web Development",
        duration: "6 Months",
        priceNum: 20,
        price: "₹20",
        description: "Master full-stack web development from scratch using modern frontend and backend technologies.",
        topics: [
            "HTML5 Structure & Semantic Tags",
            "CSS3 Styling, Flexbox, Grid, & Animations",
            "JavaScript Programming & DOM Manipulation",
            "PHP Backend Scripting",
            "MySQL Database Design & Management",
            "10+ Real-World Live Projects & Verified Certificate"
        ],
        videoUrl: "https://www.youtube.com/embed/nu_pCVPKzTk"
    },
    digitalmkt: {
        title: "Digital Marketing Masterclass",
        duration: "3 Months",
        priceNum: 30,
        price: "₹30",
        description: "Learn practical skills to scale brands and businesses through search engines and social media.",
        topics: [
            "Search Engine Optimization (SEO) Masterclass",
            "Google Ads & PPC Campaigns",
            "Meta Ads (Facebook & Instagram Marketing)",
            "Email Marketing & Automation",
            "Content Strategy & Copywriting"
        ],
        videoUrl: "https://www.youtube.com/embed/nU-IIXBWlS4"
    },
    uiux: {
        title: "UI/UX & Product Design",
        duration: "4 Months",
        priceNum: 25,
        price: "₹25",
        description: "Design intuitive and beautiful web and mobile application interfaces using industry tools.",
        topics: [
            "UX Research & Wireframing",
            "Figma Prototyping & Design Systems",
            "Color Theory & Typography",
            "Usability Testing & Design Handoff"
        ],
        videoUrl: "https://www.youtube.com/embed/c9Wg6Cb_YlU"
    }
};

function openCourseDetails(courseKey) {
    const data = courseData[courseKey];
    if (!data) return;

    let topicsHtml = data.topics.map(t => `<li><i class="fas fa-check-circle" style="color:#10B981;"></i> ${t}</li>`).join('');

    // Yahan apni QR code image ka file name/path de dein (jaise 'qr-code.jpg' ya jo bhi naam aapne rakha ho)
    const qrCodeImagePath = "qr-code1.jpeg"; 

    const modalBody = document.getElementById('courseModalBody');
    modalBody.innerHTML = `
        <h2 style="color:#0D5C3A; margin-bottom:10px;">${data.title}</h2>
        <p style="margin-bottom:15px; color:#4B5563;">${data.description}</p>
        
        <div style="display:flex; gap:20px; flex-wrap:wrap; background:#F0FDF4; padding:15px; border-radius:8px; margin-bottom:20px; align-items:center;">
            <div style="flex:1; min-width:200px;">
                <p><strong>Duration:</strong> ${data.duration}</p>
                <p><strong>Course Fee:</strong> <span style="font-size:22px; font-weight:bold; color:#0D5C3A;">${data.price}</span></p>
                <p style="font-size:12px; color:#6B7280; margin-top:5px;"><i class="fas fa-lock"></i> Scan this QR code using GPay, PhonePe or Paytm to pay and unlock instant video access.</p>
            </div>
            
            <div style="text-align:center; background:#fff; padding:10px; border-radius:8px; border:1px solid #10B981;">
                <img src="${qrCodeImagePath}" alt="UPI Payment QR Code" style="width:140px; height:140px; display:block; margin:0 auto; object-fit:contain;">
                <span style="font-size:11px; color:#0D5C3A; font-weight:bold; margin-top:5px; display:block;">Scan & Pay ${data.price}</span>
            </div>
        </div>

        <h4 style="margin-bottom:10px;">What You Will Learn:</h4>
        <ul style="list-style:none; padding-left:0; line-height:2;">
            ${topicsHtml}
        </ul>
        
        <div style="margin-top:25px; text-align:right; display:flex; gap:10px; justify-content:flex-end;">
            <button class="btn btn-outline" style="color:#0D5C3A; border-color:#0D5C3A;" onclick="closeCourseModal()">Close</button>
            <button class="btn btn-primary" onclick="startLearning('${courseKey}')"><i class="fas fa-play-circle"></i> Confirm Payment & Access Course</button>
        </div>
    `;

    document.getElementById('courseModal').style.display = 'flex';
}

function startLearning(courseKey) {
    const data = courseData[courseKey];
    if (!data) return;

    const modalBody = document.getElementById('courseModalBody');
    modalBody.innerHTML = `
        <div style="text-align:center;">
            <span class="badge" style="background:#D1FAE5; color:#0D5C3A;"><i class="fas fa-check"></i> Course Unlocked Successfully!</span>
            <h2 style="color:#0D5C3A; margin:15px 0;">${data.title}</h2>
            
            <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:10px; margin-bottom:20px; background:#000;">
                <iframe style="position:absolute; top:0; left:0; width:100%; height:100%; border:none;" 
                    src="${data.videoUrl}?autoplay=1" 
                    title="Course Lesson" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>

            <div style="text-align:left; background:#F8FAFC; padding:15px; border-radius:8px;">
                <h4 style="color:#0D5C3A; margin-bottom:8px;"><i class="fas fa-book-open"></i> Module 1: Getting Started</h4>
                <p style="font-size:14px; color:#4B5563;">Welcome to your first practical lesson! Watch the video above to begin learning right away.</p>
            </div>

            <div style="margin-top:20px; text-align:right;">
                <button class="btn btn-outline" style="color:#0D5C3A; border-color:#0D5C3A;" onclick="closeCourseModal()">Close Video</button>
            </div>
        </div>
    `;
}

function closeCourseModal() {
    document.getElementById('courseModal').style.display = 'none';
}

function openAuthModal(type) {
    document.getElementById('authModal').style.display = 'flex';
    switchAuthTab(type);
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

function switchAuthTab(type) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.getElementById('loginTabBtn');
    const signupBtn = document.getElementById('signupTabBtn');

    if (type === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        loginBtn.classList.add('active');
        signupBtn.classList.remove('active');
    } else {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        signupBtn.classList.add('active');
        loginBtn.classList.remove('active');
    }
}

window.onclick = function(event) {
    const courseModal = document.getElementById('courseModal');
    const authModal = document.getElementById('authModal');
    if (event.target === courseModal) closeCourseModal();
    if (event.target === authModal) closeAuthModal();
};
