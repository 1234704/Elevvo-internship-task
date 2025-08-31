// Blog post data
const posts = [
  { title: "Latest Tech Trends", category: "tech", date: "2025-08-10", image: "https://picsum.photos/400/200?random=1", description: "Exploring the newest innovations in technology." },
  { title: "My Trip to Japan", category: "travel", date: "2025-08-12", image: "https://picsum.photos/400/200?random=2", description: "An unforgettable experience in Tokyo and Kyoto." },
  { title: "Best Pasta Recipes", category: "food", date: "2025-08-15", image: "https://picsum.photos/400/200?random=3", description: "Delicious homemade pasta recipes for all tastes." },
  { title: "AI in Everyday Life", category: "tech", date: "2025-08-18", image: "https://picsum.photos/400/200?random=4", description: "How artificial intelligence is changing our world." },
  { title: "Backpacking Europe", category: "travel", date: "2025-08-20", image: "https://picsum.photos/400/200?random=5", description: "Tips and tricks for budget-friendly travel in Europe." },
  { title: "Top 5 Street Foods", category: "food", date: "2025-08-22", image: "https://picsum.photos/400/200?random=6", description: "Discover the tastiest street foods around the world." },
  { title: "Building with React", category: "tech", date: "2025-08-25", image: "https://picsum.photos/400/200?random=7", description: "A beginner’s guide to building modern web apps." }
];

const postsPerPage = 4;
let currentPage = 1;
let currentCategory = "all";

const blogContainer = document.getElementById("blog-container");
const pageInfo = document.getElementById("pageInfo");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Render posts
function renderPosts() {
  blogContainer.innerHTML = "";
  const filteredPosts = currentCategory === "all" ? posts : posts.filter(p => p.category === currentCategory);

  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const visiblePosts = filteredPosts.slice(start, end);

  visiblePosts.forEach(post => {
    const card = document.createElement("div");
    card.className = "blog-card";
    card.innerHTML = `
      <img src="${post.image}" alt="${post.title}">
      <div class="blog-content">
        <h3>${post.title}</h3>
        <p>${post.description}</p>
        <p class="blog-date">${post.date} | ${post.category.toUpperCase()}</p>
      </div>
    `;
    blogContainer.appendChild(card);
  });

  // Update page info
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

// Pagination buttons
prevBtn.addEventListener("click", () => {
  currentPage--;
  renderPosts();
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  renderPosts();
});

// Category filter
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    currentPage = 1;
    renderPosts();
  });
});

// Initial render
renderPosts();
