/* ========== NEWSLETTER POPUP ========== */
function subscribeNewsletter() {
    let email = document.getElementById("newsletterEmail").value;
    if (email.trim() === "") return alert("Enter your email");
    alert("Subscribed successfully! 🎉");
    document.getElementById("newsletterEmail").value = "";
}

/* ========== BLOG SEARCH + FILTER ========== */
let searchBar = document.getElementById("searchBar");
let categoryFilter = document.getElementById("categoryFilter");
let blogContainer = document.getElementById("blogContainer");

if (searchBar && categoryFilter) {
    function filterBlogs() {
        let text = searchBar.value.toLowerCase();
        let cat = categoryFilter.value;
        let cards = blogContainer.getElementsByClassName("card");

        for (let c of cards) {
            let title = c.getAttribute("data-title");
            let category = c.getAttribute("data-category");

            let matchText = title.includes(text);
            let matchCategory = (cat === "all" || cat === category);

            c.style.display = (matchText && matchCategory) ? "block" : "none";
        }
    }
    searchBar.addEventListener("input", filterBlogs);
    categoryFilter.addEventListener("change", filterBlogs);
}

/* ========== BLOG COMMENTS ========== */
function addComment() {
    let input = document.getElementById("commentInput");
    let list = document.getElementById("commentList");
    if (!input || !list) return;

    if (input.value.trim() === "") return alert("Write a comment");

    let comments = JSON.parse(localStorage.getItem("comments") || "[]");
    comments.push(input.value);
    localStorage.setItem("comments", JSON.stringify(comments));
    input.value = "";
    loadComments();
}

function loadComments() {
    let list = document.getElementById("commentList");
    if (!list) return;

    list.innerHTML = "";
    let comments = JSON.parse(localStorage.getItem("comments") || "[]");
    comments.forEach(c => list.innerHTML += `<li style="padding:8px 0;border-bottom:1px solid #ccc;">${c}</li>`);
}
loadComments();

/* ========== TRAVEL STORIES ========== */
function submitStory() {
    let name = document.getElementById("storyName");
    let text = document.getElementById("storyText");
    let msg = document.getElementById("storyMsg");

    if (!name || !text) return;

    if (name.value.trim() === "" || text.value.trim() === "")
        return alert("Fill all fields");

    let stories = JSON.parse(localStorage.getItem("stories") || "[]");
    stories.push({ name: name.value, story: text.value });
    localStorage.setItem("stories", JSON.stringify(stories));

    msg.innerHTML = "Story submitted successfully! 🎉";
    name.value = "";
    text.value = "";
    loadStories();
}

function loadStories() {
    let box = document.getElementById("storyList");
    if (!box) return;

    let stories = JSON.parse(localStorage.getItem("stories") || "[]");
    box.innerHTML = "";
    stories.forEach(s => {
        box.innerHTML += `
          <div class="card" style="padding:15px;margin-bottom:20px;">
            <h3>${s.name}</h3>
            <p style="margin-top:8px;">${s.story}</p>
          </div>`;
    });
}
loadStories();

/* ========== GUIDE PROFILE AUTO CONTENT ========== */
let params = new URLSearchParams(window.location.search);
let id = parseInt(params.get("id"));

const guides = {
  1: { name: "Arun Shetty", img: "./assets/guide1.jpg", desc: "10+ years guiding tourists across beaches, cultural & adventure sports." },
  2: { name: "Maria D’Souza", img: "./assets/guide2.jpg", desc: "Certified cultural guide & Yakshagana specialist with 7 years experience." },
  3: { name: "Rahul Nayak", img: "./assets/guide3.jpg", desc: "Adventure, island & trekking planner – expert of St. Mary’s Island routes." }
};

if (id && guides[id]) {
    document.getElementById("guideName").innerText = guides[id].name;
    document.getElementById("guideImg").src = guides[id].img;
    document.getElementById("guideDesc").innerText = guides[id].desc;
}

/* ========== GUIDE BOOKING ========== */
function bookTour() {
    let name = document.getElementById("tourName").value;
    let phone = document.getElementById("tourPhone").value;
    let date = document.getElementById("tourDate").value;
    let msg = document.getElementById("bookingMsg");

    if (!name || !phone || !date) return alert("Fill all fields");
    msg.innerHTML = "Your booking request has been sent! ✔";
}

/* ========== GUIDE REVIEWS ========== */
function addReview() {
    let input = document.getElementById("reviewInput");
    if (!input) return;

    let reviews = JSON.parse(localStorage.getItem("reviews" + id) || "[]");
    reviews.push(input.value);
    localStorage.setItem("reviews" + id, JSON.stringify(reviews));
    input.value = "";
    loadReviews();
}

function loadReviews() {
    let box = document.getElementById("reviewList");
    if (!box) return;

    let reviews = JSON.parse(localStorage.getItem("reviews" + id) || "[]");
    box.innerHTML = "";
    reviews.forEach(r => box.innerHTML += `<li style="padding:8px 0;border-bottom:1px solid #ccc;">${r}</li>`);
}
loadReviews();

/* ========== CONTACT FORM ========== */
function sendContact() {
    let name = document.getElementById("contactName").value;
    let email = document.getElementById("contactEmail").value;
    let msg = document.getElementById("contactMsg").value;
    let status = document.getElementById("contactStatus");

    if (!name || !email || !msg) return alert("Fill all fields");

    status.innerHTML = "Message sent successfully! 📩";
}
