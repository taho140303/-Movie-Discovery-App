// Dữ liệu phim mẫu (Data Layer)
const movies = [
    {
        id: 1,
        title: "Case Closed: The Crimson Love Letter",
        year: 2017,
        poster: "images/conan.jpg",
        genre: ["Hoạt hình", "Trinh thám"],
        director: "Shizuno Kobun và kịch bản bởi Sakurai Takeharu",
        cast: "Takayama Minami, Yamaguchi Kappei, Yamazaki Wakana, Koyama Rikiya, Horikawa Ryo  ",
        desc: "Vụ án mạng bí ẩn xảy ra tại một buổi lễ kỷ niệm quan trọng, Conan phải chạy đua với thời gian để tìm ra hung thủ trước khi thảm kịch tiếp theo xảy ra."
    },
    {
        id: 2,
        title: "The Moon",
        year: 2023,
        poster: "images/themoon.jpg",
        genre: ["Viễn tưởng"],
        director: "Kim Yong-hwa",
        cast: " Doh Kyung-soo, Sol Kyung-gu, Kim Hee-ae",
        desc: "Tác phẩm kể về câu chuyện đầy kịch tính về sứ mệnh thám hiểm mặt trăng đầu tiên của các phi hành đoàn Hàn Quốc và hành trình sinh tồn của phi hành gia trẻ Hwang Sun-woo trước những thảm họa trong không gian."
    },
    {
        id: 3,
        title: "Can This Love Be Translated?",
        year: 2026,
        poster: "images/tynaddk.jpg",
        genre: ["Lãng mạn", "Tâm lý"],
        director: "Yoo Young-eun",
        cast: "Kim Seon-ho, Go Youn-jung, Sota Fukushi, Choi Woo-sung, Lee Yi-dam",
        desc: "Phim kể về câu chuyện tình yêu giữa một chàng phiên dịch viên đa ngôn ngữ và một nữ diễn viên nổi tiếng."
    },
    {
        id: 4,
        title: "Đất rừng phương Nam",
        year: 1997,
        poster: "images/dpn.jpg",
        genre: ["Lịch sử"],
        director: "Nguyễn Vinh Sơn",
        cast: "Hùng Thuận, Phùng Ngọc, Thúy Loan, Thanh Điền, Lê Quang, Mạnh Dung, Kiều Oanh, Cát Phượng, Trung Dân, Ánh Hoa, Mạc Can",
        desc: "Bộ phim dựa trên tiểu thuyết Đất rừng phương Nam của nhà văn Đoàn Giỏi,[2] kể về hành trình tìm cha của một cậu bé ở vùng Tây Nam Bộ."
    },
    {
        id: 5,
        title: "Dear X",
        year: 2025,
        poster: "images/x.jpg",
        genre: ["Tâm lý", "Lãng mạn", "Kịch tính"],
        director: "Choi Ja-won và Vanziun đồng biên kịch, Lee Eung-bok và Park So-hyun đạo diễn",
        cast: " Kim You-jung , Kim Young-dae , Kim Do-hoon và Lee Yul-eum",
        desc: "phim kể về sự thăng trầm của nữ diễn viên hàng đầu Baek Ah-jin và hai bộ mặt thật ẩn giấu đằng sau đó."
    },
    {
        id: 6,
        title: "Mai",
        year: 2024,
        poster: "images/mai.jpg",
        genre: ["Hài", "Gia đình"],
        director: "Trấn Thành",
        cast: " Phương Anh Đào, Tuấn Trần, Trấn Thành, Ngọc Giàu, Khả Như, Uyển Ân, Anh Đức, Việt Anh và Hồng Đào.",
        desc: "Mai là bộ phim điện ảnh tâm lý, tình cảm của đạo diễn Trấn Thành, xoay quanh cuộc đời đầy sóng gió của một người phụ nữ tên Mai."
    },
    {
        id: 7,
        title: "Tiểu yêu quái núi Lãng Lãng",
        year: 2025,
        poster: "images/yeuquai.jpg",
        genre: ["Phiêu lưu"],
        director: "Ư Thủy",
        cast: "Hãng phim hoạt hình Thượng Hải ",
        desc: " là một bộ phim hoạt hình giả tưởng Trung Quốc năm 2025 do Ư Thủy viết kịch bản và đạo diễn."
    },
    {
        id: 8,
        title: "Arcane: League of Legends",
        year: 2021,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc-nH5A49Z1J5RbY4zin-eMa0iVoeyT-qekoYExcfU30be8NZw",
        genre: ["Hành động", "Phiêu lưu"],
        director: "Pascal Charrue, Arnaud Delord, Bart Maunoury ",
        cast: "Hailee Steinfeld, Ella Purnell, Kevin Alejandro, Katie Leung, Jason Spisak, Toks Olagundoye, Harry Lloyd, JB Blanc, Reed Shannon, Mick Wingert, Amirah Vann, Ellen Thomas, Brett Tucker",
        desc: "Lấy bối cảnh trong vũ trụ League of Legends của Riot , phim chủ yếu tập trung vào hai chị em Violet/Vi ( Hailee Steinfeld ) và Powder/Jinx ( Ella Purnell ) khi họ bị cuốn vào cuộc xung đột giữa thế giới ngầm Zaun quê hương của họ và thành phố Piltover."
    },
    {
        id: 9,
        title: "Haikyu!! The Dumpster Battle",
        year: 2014,
        poster: "images/hakiyu.jpg",
        genre: ["Hài", "Thể thao"],
        director: "Susumu Mitsunaka",
        cast: "Ayumu Murase, Kaito Ishikawa, Yuki Kaji, Mamoru Miyano, Nobuhiko Okamoto, Ryota Osaka, Takahiro Sakurai, Saori Hayami, Yoshimasa Hosoya, Kazunari Evani, Tomoaki Maeno, Kouki Uchiyama, Nobuyuki Hiyama, Yuichi Nakamura, Hiroshi Kamiya, Daisuke Namikawa, Koki Uchiyama, Toshiyuki Toyonaga, Kaito Ishikawa, Nobuhiko Okamoto, Ryota Osaka, Takahiro Sakurai, Saori Hayami, Yoshimasa Hosoya, Kazunari Evani, Tomoaki Maeno, Kouki Uchiyama, Nobuyuki Hiyama, Yuichi Nakamura, Hiroshi Kamiya, Daisuke Namikawa, Koki Uchiyama",
        desc: "Sau khi nhận được một bức thư từ người bạn thời thơ ấu của mình, Hinata Shoyo, người đã rời quê hương để theo đuổi giấc mơ trở thành một vận động viên bóng chuyền chuyên nghiệp, Tobio Kageyama đã quyết định theo đuổi ước mơ của mình và trở thành một vận động viên bóng chuyền chuyên nghiệp."
    },
    {
        id: 10,
        title: "That Time I Got Reincarnated as a Slime",
        year: 2024,
        poster: "images/sml.jpg",
        genre: ["Hoạt hình", "Phiêu lưu"],
        director: "Yasuhito Tatsumi",
        cast: "Dàn diễn viên lồng tiếng (seiyuu) chính bao gồm Miho Okasaki (Rimuru), cùng các nhân vật khác như Mao Ichimichi và Kanehira Yamamoto. ",
        desc: "Câu chuyện kể về Satoru Mikami, một nhân viên văn phòng bị sát hại và sau đó được tái sinh trong mộtthế giới kiếm hiệp và phép thuật thành con slime , người bắt đầu tập hợp các đồng minh để xây dựng quốc gia quái vật của riêng mình."
    }
];

// --- 1. DOM Elements ---
const movieGrid = document.getElementById('movie-grid');
const searchInput = document.getElementById('search-input');
const genreContainer = document.getElementById('genre-filters');
const themeSwitch = document.getElementById('theme-switch');
const noResults = document.getElementById('no-results');

const modal = document.getElementById('movie-modal');
const modalClose = document.querySelector('.close-btn');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalYear = document.getElementById('modal-year');
const modalGenre = document.getElementById('modal-genre');
const modalDirector = document.getElementById('modal-director-name');
const modalCast = document.getElementById('modal-cast-list');
const modalDesc = document.getElementById('modal-desc');

// --- 2. State ---
let activeFilters = {
    search: '',
    genres: []
};

// --- 3. Initialization ---
function init() {
    renderMovies(movies);
    generateGenreCheckboxes();
    loadTheme();
}

// --- 4. Render Functions ---
function renderMovies(data) {
    movieGrid.innerHTML = ''; // Clear current

    if (data.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        data.forEach((movie, index) => {
            const card = document.createElement('div');
            card.classList.add('movie-card');
            // Add style delay for items beyond the first 10 if needed, or just let CSS handle it
            card.style.animationDelay = `${index * 0.1}s`;
            card.onclick = () => openModal(movie);

            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${movie.poster}" alt="${movie.title}" class="card-poster" loading="lazy" onerror="this.src='https://placehold.co/300x450/2e4a3d/FFF?text=No+Image'">
                    <div class="card-overlay">
                        <span class="overlay-btn">Xem chi tiết</span>
                    </div>
                </div>
                <div class="card-info">
                    <h3 class="card-title">${movie.title}</h3>
                    <p class="card-year">${movie.year}</p>
                </div>
            `;
            movieGrid.appendChild(card);
        });
    }
}

function generateGenreCheckboxes() {
    // Extract unique genres
    const allGenres = new Set();
    movies.forEach(movie => {
        movie.genre.forEach(g => allGenres.add(g));
    });

    const sortedGenres = Array.from(allGenres).sort();

    // Create HTML
    sortedGenres.forEach(genre => {
        const div = document.createElement('div');
        div.classList.add('genre-item');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = genre;
        checkbox.id = `genre-${genre}`;
        checkbox.addEventListener('change', handleFilterChange);

        const label = document.createElement('label');
        label.htmlFor = `genre-${genre}`;
        label.innerText = genre;

        div.appendChild(checkbox);
        div.appendChild(label);
        genreContainer.appendChild(div);
    });
}

// --- 5. Filtering Logic ---
function filterMovies() {
    const { search, genres } = activeFilters;

    const filtered = movies.filter(movie => {
        // Search Logic: Title must contain search term (case-insensitive)
        const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());

        // Genre Logic: If generic selected, movie must have AT LEAST ONE of the selected genres.
        // If no genres selected, show all.
        const matchesGenre = genres.length === 0 || movie.genre.some(g => genres.includes(g));

        return matchesSearch && matchesGenre;
    });

    renderMovies(filtered);
}

function handleFilterChange(e) {
    const value = e.target.value;
    if (e.target.checked) {
        activeFilters.genres.push(value);
    } else {
        activeFilters.genres = activeFilters.genres.filter(g => g !== value);
    }
    filterMovies();
}

// debounce function
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

// De-bounced search handler
const handleSearch = debounce((e) => {
    activeFilters.search = e.target.value.trim();
    filterMovies();
}, 400); // 400ms delay

searchInput.addEventListener('input', handleSearch);

// --- 6. Modal Logic ---
function openModal(movie) {
    modalImg.src = movie.poster;
    modalImg.onerror = () => { modalImg.src = 'https://placehold.co/300x450?text=No+Image'; };
    modalTitle.innerText = movie.title;
    modalYear.innerText = movie.year;
    modalGenre.innerText = movie.genre.join(', ');
    modalDirector.innerText = movie.director;
    modalCast.innerText = movie.cast;
    modalDesc.innerText = movie.desc;

    modal.classList.remove('hidden');
    modal.classList.add('show'); // Logic CSS display handled by remove hidden, opacity by show

    // Slight quirk fix: remove hidden makes it flex, but opacity 0. Adding show makes opacity 1.
    // We need to ensure display is flex before adding opacity
}

function closeModal() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300); // Wait for transition
}

modalClose.onclick = closeModal;
window.onclick = (e) => {
    if (e.target === modal) {
        closeModal();
    }
};

// --- 7. Theme Logic ---
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeSwitch.checked = true;
    }
}

themeSwitch.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
});

// Run
init();
