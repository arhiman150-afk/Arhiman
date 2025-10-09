// Demo user store (replace with real backend for production)
const users = [{ username: "testuser", password: "test123" }];

// Demo reviews/comments
let reviews = [
    {
        reviewer: "Alice", date: "2025-09-01", rating: 5, text: "Amazing experience! Highly recommended.", avatar: "A"
    },
    {
        reviewer: "Bob", date: "2025-08-18", rating: 4, text: "Great place, good hotels!", avatar: "B"
    }
];

let currentUser = null;

// Demo destination data
const demoDestinations = [
    {
        name: "Paris",
        country: "France",
        img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=800&q=80", // Eiffel Tower view
        tags: ["Romantic", "Art", "Food"],
        rating: 4.8,
        reviews: 1521,
        hotels: [
            { name: "Hotel Lutetia", stars: 5, price: "$320/night", desc: "Luxury hotel in Saint-Germain." },
            { name: "Hotel Regina Louvre", stars: 4, price: "$210/night", desc: "Classic stay near Louvre." }
        ],
        places: [
            { name: "Eiffel Tower", icon: "🗼" }, { name: "Louvre Museum", icon: "🖼️" }
        ],
        seasons: [
            { name: "Spring", desc: "Best for pleasant weather & flowers.", icon: "🌸" },
            { name: "Summer", desc: "Festivals & lively streets.", icon: "☀️" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=400&q=80", // Eiffel Tower
            "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&q=80"
        ]
    },
    {
        name: "Tokyo",
        country: "Japan",
        img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800&q=80", // Tokyo city view
        tags: ["Modern", "Culture", "Technology"],
        rating: 4.7,
        reviews: 1280,
        hotels: [
            { name: "Park Hyatt Tokyo", stars: 5, price: "$400/night", desc: "City view luxury." },
            { name: "Shinjuku Granbell", stars: 4, price: "$180/night", desc: "Trendy stay in Shinjuku." }
        ],
        places: [
            { name: "Tokyo Tower", icon: "🗼" }, { name: "Meiji Shrine", icon: "⛩️" }
        ],
        seasons: [
            { name: "Spring", desc: "Cherry blossom season.", icon: "🌸" },
            { name: "Autumn", desc: "Colorful leaves.", icon: "🍁" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=400&q=80",
            "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=400&q=80" // Cherry blossom
        ]
    },
    {
        name: "Wayanad",
        country: "India",
        img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&q=80", // Natural area view
        tags: ["Nature", "Adventure", "Greenery"],
        rating: 4.6,
        reviews: 900,
        hotels: [
            { name: "Wildflower Resort", stars: 4, price: "₹3500/night", desc: "Stay amid tea estates." },
            { name: "Vythiri Village", stars: 5, price: "₹6500/night", desc: "Luxury forest resort." }
        ],
        places: [
            { name: "Edakkal Caves", icon: "🗻" },
            { name: "Banasura Sagar Dam", icon: "🏞️" }
        ],
        seasons: [
            { name: "Monsoon", desc: "Lush greenery, waterfalls.", icon: "🌧️" },
            { name: "Winter", desc: "Cool, pleasant weather.", icon: "❄️" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&q=80",
            "https://images.unsplash.com/photo-1465101178521-c1a9136a3f18?w=400&q=80"
        ]
    },
    {
        name: "Munnar",
        country: "India",
        img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3f18?w=800&q=80", // Tea plantations
        tags: ["Hill Station", "Tea", "Romantic"],
        rating: 4.7,
        reviews: 1021,
        hotels: [
            { name: "Tea County", stars: 4, price: "₹4000/night", desc: "Beautiful views, top facilities." },
            { name: "Windermere Estate", stars: 5, price: "₹7000/night", desc: "Premium tea estate stay." }
        ],
        places: [
            { name: "Tea Gardens", icon: "🌱" },
            { name: "Eravikulam National Park", icon: "🦌" }
        ],
        seasons: [
            { name: "Summer", desc: "Escape the heat.", icon: "☀️" },
            { name: "Winter", desc: "Foggy, chill mornings.", icon: "❄️" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1465101178521-c1a9136a3f18?w=400&q=80", // Tea plantation
            "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&q=80"
        ]
    },
    {
        name: "Kochi",
        country: "India",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80", // Water/boats/Chinese nets
        tags: ["City", "Culture", "Sea"],
        rating: 4.5,
        reviews: 765,
        hotels: [
            { name: "Brunton Boatyard", stars: 5, price: "₹8000/night", desc: "Luxury heritage by the sea." },
            { name: "Taj Malabar Resort", stars: 4, price: "₹6000/night", desc: "Island hotel with views." }
        ],
        places: [
            { name: "Fort Kochi", icon: "🏰" },
            { name: "Chinese Fishing Nets", icon: "🎣" }
        ],
        seasons: [
            { name: "Winter", desc: "Best for festivals.", icon: "🎉" },
            { name: "Monsoon", desc: "Romantic rains.", icon: "🌧️" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1533106418989-88406c7bfa8a?w=400&q=80", // Cochin water
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80" // Chinese nets
        ]
    },
    {
        name: "Kerala Backwaters",
        country: "India",
        img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
        tags: ["Water", "Relax", "Nature"],
        rating: 4.8,
        reviews: 1100,
        hotels: [
            { name: "Lake Palace Resort", stars: 5, price: "₹9000/night", desc: "Houseboat stay." },
            { name: "Punnamada Resort", stars: 4, price: "₹5000/night", desc: "Traditional waterfront." }
        ],
        places: [
            { name: "Alleppey", icon: "🚤" },
            { name: "Kumarakom", icon: "🦆" }
        ],
        seasons: [
            { name: "Winter", desc: "Best weather for houseboats.", icon: "❄️" },
            { name: "Monsoon", desc: "Magical water levels.", icon: "🌧️" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80",
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80"
        ]
    },
    {
        name: "Jammu & Kashmir",
        country: "India",
        img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
        tags: ["Mountains", "Snow", "Paradise"],
        rating: 4.9,
        reviews: 1345,
        hotels: [
            { name: "The Khyber Himalayan Resort", stars: 5, price: "₹12000/night", desc: "Luxury in Gulmarg." },
            { name: "Vivanta Dal View", stars: 4, price: "₹9500/night", desc: "Dal Lake panorama." }
        ],
        places: [
            { name: "Gulmarg", icon: "🏔️" },
            { name: "Srinagar", icon: "🏞️" }
        ],
        seasons: [
            { name: "Winter", desc: "Snow sports, white landscapes.", icon: "❄️" },
            { name: "Spring", desc: "Tulip gardens, pleasant climate.", icon: "🌷" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80",
            "https://images.unsplash.com/photo-1465101178521-c1a9136a3f18?w=400&q=80"
        ]
    }
];

// Utility: Render destinations
function renderDestinations(destinations) {
    const grid = document.getElementById("destinations-grid");
    grid.innerHTML = "";
    destinations.forEach(dest => {
        grid.innerHTML += `
        <div class="destination-card" onclick="showDetail('${dest.name}')">
            <div class="destination-image" style="background:url('${dest.img}') center/cover">
                <span class="destination-badge">${dest.country}</span>
            </div>
            <div class="destination-content">
                <div class="destination-header">
                    <h3>${dest.name}</h3>
                    <span class="rating"><span class="stars">★</span>${dest.rating}</span>
                </div>
                <div class="destination-tags">
                    ${dest.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
                </div>
                <p>Hotels: ${dest.hotels.length}, Places: ${dest.places.length}</p>
                <div class="destination-footer">
                    <span class="rating-text">${dest.reviews} reviews</span>
                    <button class="btn btn-outline" onclick="showDetail('${dest.name}');event.stopPropagation();">Learn More</button>
                </div>
            </div>
        </div>
        `;
    });
}
// Initial render
renderDestinations(demoDestinations);

// Search functionality
document.getElementById("search-form").onsubmit = function(e) {
    e.preventDefault();
    let val = document.getElementById("destination-input").value.toLowerCase();
    let filtered = demoDestinations.filter(dest => dest.name.toLowerCase().includes(val) || dest.country.toLowerCase().includes(val));
    if(filtered.length === 0) {
        alert("No destinations found. Try another place!");
    } else {
        renderDestinations(filtered);
    }
};

// Detail modal
window.showDetail = function(name) {
    let dest = demoDestinations.find(d => d.name === name);
    if(!dest) return;
    let modal = document.getElementById("detail-modal");
    let content = document.getElementById("detail-content");
    content.innerHTML = `
        <div class="detail-hero" style="background-image:url('${dest.img}')">
            <div class="detail-hero-content">
                <h2>${dest.name}</h2>
                <p>${dest.country} &middot; ${dest.tags.join(", ")}</p>
            </div>
        </div>
        <div class="detail-body">
            <div class="detail-section">
                <h3>Photo Gallery</h3>
                <div class="photo-gallery">
                    ${dest.gallery.map(url => `<div class="photo-item"><img src="${url}" alt="Photo of ${dest.name}"></div>`).join("")}
                </div>
            </div>
            <div class="detail-section">
                <h3>Hotels</h3>
                <div class="hotels-grid">
                    ${dest.hotels.map(hotel => `
                        <div class="hotel-card">
                            <h4>${hotel.name}</h4>
                            <span class="hotel-stars">${'★'.repeat(hotel.stars)}</span>
                            <p>${hotel.desc}</p>
                            <div class="hotel-price">${hotel.price}</div>
                        </div>
                    `).join("")}
                </div>
            </div>
            <div class="detail-section">
                <h3>Places to Visit</h3>
                <div class="places-grid">
                    ${dest.places.map(place => `
                        <div class="place-item">
                            <span class="place-icon">${place.icon}</span>
                            <span class="place-name">${place.name}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
            <div class="detail-section">
                <h3>Best Seasons</h3>
                <div class="seasons-grid">
                    ${dest.seasons.map(season => `
                        <div class="season-card">
                            <div class="season-icon">${season.icon}</div>
                            <h4>${season.name}</h4>
                            <p>${season.desc}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
            <div class="detail-section">
                <h3>User Reviews</h3>
                <div class="reviews-list">
                    ${reviews.map(r => `
                        <div class="review-card">
                            <div class="review-header">
                                <div class="reviewer-info">
                                    <div class="reviewer-avatar">${r.avatar}</div>
                                    <span class="reviewer-name">${r.reviewer}</span>
                                </div>
                                <span class="review-date">${r.date}</span>
                            </div>
                            <div class="review-rating">${'★'.repeat(r.rating)}</div>
                            <p>${r.text}</p>
                        </div>
                    `).join("")}
                </div>
                ${currentUser ? `
                <div style="margin-top:2rem;">
                    <form id="review-form">
                        <div class="form-group">
                            <label>Add Your Review</label>
                            <textarea id="review-text" rows="3" required placeholder="Share your experience..."></textarea>
                        </div>
                        <div class="form-group">
                            <label>Rating</label>
                            <select id="review-rating">
                                <option value="5">5 - Excellent</option>
                                <option value="4">4 - Very Good</option>
                                <option value="3">3 - Good</option>
                                <option value="2">2 - Fair</option>
                                <option value="1">1 - Poor</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Submit Review</button>
                    </form>
                </div>
                ` : `<div style="margin-top:2rem; color:#667eea;">Login to add your review!</div>`}
            </div>
        </div>
        <button class="modal-close" onclick="closeDetail()">&times;</button>
    `;
    modal.style.display = "flex";
    // Review form handler
    setTimeout(() => {
        let rf = document.getElementById("review-form");
        if(rf) {
            rf.onsubmit = function(e) {
                e.preventDefault();
                let txt = document.getElementById("review-text").value;
                let rating = parseInt(document.getElementById("review-rating").value);
                reviews.unshift({
                    reviewer: currentUser.username, date: new Date().toISOString().slice(0,10),
                    rating, text: txt, avatar: currentUser.username[0].toUpperCase()
                });
                showDetail(dest.name);
            };
        }
    }, 200);
}
window.closeDetail = function() {
    document.getElementById("detail-modal").style.display = "none";
};

// Auth modal logic
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const authModal = document.getElementById("auth-modal");
const authClose = document.getElementById("auth-close");
const authTitle = document.getElementById("auth-title");
const authForm = document.getElementById("auth-form");
const authMessage = document.getElementById("auth-message");
const switchAuth = document.getElementById("switch-auth");
let isLogin = true;

// Show modal
function showAuthModal(login=true) {
    isLogin = login;
    authTitle.textContent = login ? "Login" : "Sign Up";
    document.getElementById("auth-submit").textContent = login ? "Login" : "Sign Up";
    switchAuth.textContent = login ? "Don't have an account? Sign up" : "Already have an account? Login";
    authMessage.style.display = "none";
    authModal.style.display = "flex";
}
loginBtn.onclick = () => showAuthModal(true);
signupBtn.onclick = () => showAuthModal(false);
authClose.onclick = () => { authModal.style.display = "none"; };
switchAuth.onclick = () => showAuthModal(!isLogin);

authForm.onsubmit = function(e) {
    e.preventDefault();
    let username = document.getElementById("auth-username").value.trim();
    let password = document.getElementById("auth-password").value.trim();
    if(isLogin) {
        // Simple demo auth
        let user = users.find(u => u.username === username && u.password === password);
        if(user) {
            currentUser = user;
            updateUserUI();
            authModal.style.display = "none";
        } else {
            showAuthError("Invalid username or password.");
        }
    } else {
        if(users.find(u => u.username === username)) {
            showAuthError("Username already exists.");
        } else {
            let newUser = { username, password };
            users.push(newUser);
            currentUser = newUser;
            updateUserUI();
            authModal.style.display = "none";
        }
    }
};
function showAuthError(msg) {
    authMessage.textContent = msg;
    authMessage.className = "message error-message";
    authMessage.style.display = "block";
}
// User UI
function updateUserUI() {
    if(currentUser) {
        document.getElementById("user-section").style.display = "flex";
        document.getElementById("user-greeting").textContent = `Hi, ${currentUser.username}`;
        document.getElementById("user-avatar").textContent = currentUser.username[0].toUpperCase();
        loginBtn.style.display = "none";
        signupBtn.style.display = "none";
        document.getElementById("logout-btn").style.display = "inline-block";
    } else {
        document.getElementById("user-section").style.display = "flex";
        document.getElementById("user-greeting").textContent = "";
        document.getElementById("user-avatar").textContent = "";
        loginBtn.style.display = "inline-block";
        signupBtn.style.display = "inline-block";
        document.getElementById("logout-btn").style.display = "none";
    }
}
document.getElementById("logout-btn").onclick = function() {
    currentUser = null; updateUserUI();
};

// Navigation
document.getElementById("home-link").onclick = function(e) { e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); };
document.getElementById("news-link").onclick = function(e) { e.preventDefault(); alert("News section coming soon!"); };
document.getElementById("contact-link").onclick = function(e) { e.preventDefault(); alert("Contact us at wander@guide.com"); };
document.getElementById("more-link").onclick = function(e) { e.preventDefault(); alert("More features coming soon!"); };
document.getElementById("explore-btn").onclick = function() { document.getElementById("search-section").scrollIntoView({behavior:"smooth"}); };
document.getElementById("learn-more-btn").onclick = function() { alert("WanderGuide helps you discover destinations, hotels, places, user reviews, and more!"); };

// Modal close on background click
window.onclick = function(e) {
    if(e.target === authModal) authModal.style.display = "none";
    if(e.target === document.getElementById("detail-modal")) closeDetail();
};

// Responsive menus (demo)
document.getElementById("mobile-menu").onclick = function() {
    document.querySelector(".nav-links").classList.toggle("nav-links-active");
};

// Initial UI update
updateUserUI();
