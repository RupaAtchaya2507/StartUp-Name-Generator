const adjectives = [
  "Quantum", "Smart", "NextGen", "Bright", "Fast", "Hyper", 
  "Dynamic", "Agile", "Creative", "Bold", "Epic", "Global",
  "Infinite", "Virtual", "Rapid", "Secure", "Visionary", "Nova",
  "Ultra", "Future", "Mega", "Cloudy", "Neural", "Digital"
];

const nouns = [
  "Labs", "AI", "Solutions", "Tech", "Systems", "Cloud",
  "Hub", "Works", "Network", "Dynamics", "Edge", "Space", 
  "Data", "Logic", "Forge", "Matrix", "Analytics", "Factory",
  "Flow", "Stack", "Core", "Pulse", "Sphere", "Studio"
]; 

const slogans = [
  "Innovating the Future",
  "Your Growth Partner",
  "Tech That Inspires",
  "Solutions for Tomorrow",
  "Dream. Build. Scale.",
  "Next-Level Innovation",
  "Empowering Your Vision",
  "Where Ideas Take Flight",
  "Building Smarter Futures",
  "Innovation Made Simple",
  "Transforming Possibilities",
  "Code. Create. Conquer.",
  "Turning Concepts into Reality",
  "Your Success, Our Mission",
  "Redefining Technology",
  "Designing Tomorrow Today",
  "From Imagination to Innovation",
  "Accelerating Your Growth",
  "Future-Ready Solutions",
  "Connecting Minds and Tech"
];

const generateBtn = document.getElementById("generate-btn");
const nameGrid = document.getElementById("name-grid");
const searchBar = document.getElementById("search-bar");
const favoritesSection = document.getElementById("favorites-section");
const darkToggle = document.getElementById("dark-toggle");
const htmlRoot = document.getElementById("html-root");
const downloadFavBtn = document.getElementById("download-fav");
const popSound = document.getElementById("pop-sound");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let generatedNames = JSON.parse(sessionStorage.getItem("generatedNames")) || [];

function updateGeneratedGrid() {
  nameGrid.innerHTML = "";
  generatedNames.forEach(name => {
    const card = createCard(name);
    nameGrid.appendChild(card);
  });
}


function generateName() {
  if (generatedNames.length >= adjectives.length * nouns.length) {
    showToast("🎉 All unique names generated!");
    return null; // No more unique names
  }

  let name;
  do {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    name = `${adj} ${noun}`;
  } while (generatedNames.includes(name));

  return name;
} 

function createCard(name) {
  const card = document.createElement("div");
  card.className = "bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/20 dark:border-black/10 hover:scale-105 hover:shadow-2xl transition-transform duration-300"; 

  const title = document.createElement("h3");
  title.className = "text-xl font-semibold uppercase text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] mb-2 mt-5";
  typeEffect(title, name);
  card.appendChild(title);

  const slogan = document.createElement("p");
  slogan.className = "text-xs tracking-wide text-indigo-200 mb-1";
  slogan.textContent  = generateSlogan();
  card.appendChild(slogan);

  const btnContainer = document.createElement("div");
  btnContainer.className = "flex space-x-10 mt-5";

  const copyBtn = document.createElement("button");
  copyBtn.textContent = "📋 Copy";
  copyBtn.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm text-gray-800 dark:text-gray-200 text-sm font-medium border border-gray-300 dark:border-gray-600 hover:bg-white/20 dark:hover:bg-black/10 hover:scale-105 transition duration-200 shadow-sm";
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(name).then(() => {
      showToast(`✅ Copied ${name}`);
    });
  });
  btnContainer.appendChild(copyBtn);

  const favBtn = document.createElement("button");
  favBtn.textContent = favorites.includes(name) ? "★ Favorited" : "☆ Favorite";
  favBtn.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm text-gray-800 dark:text-gray-200 text-sm font-medium border border-gray-300 dark:border-gray-600 hover:bg-white/20 dark:hover:bg-black/10 hover:scale-105 transition duration-200 shadow-sm";
  favBtn.addEventListener("click", () => {
    if (favorites.includes(name)) {
      favorites = favorites.filter(fav => fav !== name);
      favBtn.textContent = "☆ Favorite";
      showToast(`❌ "${name}" removed from Favorites`);
    } else {
      favorites.push(name);
      favBtn.textContent = "★ Favorited";
      showToast(`⭐ "${name}" added to Favorites`);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoritesSection();
  });
  btnContainer.appendChild(favBtn);

  card.appendChild(title);
  card.appendChild(btnContainer);

  return card;
}

function updateFavoritesSection() {
  favoritesSection.innerHTML = "<h2 class='text-xl text-white font-bold mb-2'>⭐ Favorites</h2>";
  favorites.forEach(name => {
    const favCard = document.createElement("div");
    favCard.className = "flex justify-between items-center bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-2xl shadow-lg p-3 mb-4 border border-white/20 dark:border-black/10 hover:scale-105 hover:shadow-2xl transition-transform duration-300";
    
    favCard.innerHTML = `
      <span>${name}</span>
      <button class="bg-red-600 px-2 py-1 rounded text-white hover:bg-red-400">X</button>
    `;

    favCard.querySelector("button").addEventListener("click", () => {
      favorites = favorites.filter(fav => fav !== name);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      updateFavoritesSection();
      showToast(`❌ "${name}" removed from Favorites`);
    });

    favoritesSection.appendChild(favCard);
  });
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.className = "fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white px-4 py-2 rounded shadow-lg opacity-90 animate-bounce";
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2000);
}

function typeEffect(element, text, speed = 100) {
  element.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i == text.length) clearInterval(timer);
  }, speed);
}

function generateSlogan() {
  return slogans[Math.floor(Math.random() * slogans.length)];
}

generateBtn.addEventListener("click", () => {
  const name = generateName();

  if (!name) return;

  if (generatedNames.includes(name)) {
    showToast(`⚠️ "${name}" already generated`);
    return;
  }
  
  generatedNames.unshift(name);
  sessionStorage.setItem("generatedNames", JSON.stringify(generatedNames));

  updateGeneratedGrid();

  popSound.currentTime = 0;
  popSound.play();

  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#FFD700", "#FF69B4", "#1E90FF", "#32CD32"]
  });
}); 

searchBar.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const cards = nameGrid.children;

  Array.from(cards).forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    if(name.includes(searchTerm)) {
      card.style.display = "flex";
    } else{
      card.style.display = "none";
    }
  });
});

if (localStorage.getItem("darkMode") === "enabled") {
  htmlRoot.classList.add("dark");
  darkToggle.textContent = "☀️"; 
} else {
  darkToggle.textContent = "🌙"; 
}

darkToggle.addEventListener("click", () => {
  if (htmlRoot.classList.contains("dark")) {
    htmlRoot.classList.remove("dark");
    localStorage.setItem("darkMode", "disabled");
    darkToggle.textContent = "🌙"; 
  } else {
    htmlRoot.classList.add("dark");
    localStorage.setItem("darkMode", "enabled");
    darkToggle.textContent = "☀️"; 
  }
});

if(downloadFavBtn) {
  downloadFavBtn.addEventListener("click", () => {
    if(favorites.length == 0){
      alert("No favorites to download!");
      return;
    }

    const csvContent =  "data:text/csv;charset=utf-8," + favorites.map((name) => name).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "favorite_startup_names.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

updateFavoritesSection();
updateGeneratedGrid();
