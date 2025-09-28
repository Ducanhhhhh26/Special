document.addEventListener("DOMContentLoaded", () => {
  // Quản lý tài khoản
  let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  const hasAdmin = accounts.some((account) => account.role === "Admin");
  if (!hasAdmin) {
    const defaultAdmin = {
      accountId: "TK000001",
      fullName: "Admin User",
      email: "admin@example.com",
      password: "Admin@123",
      dob: "01/01/1990",
      phone: "0123456789",
      hometown: "Hà Nội",
      role: "Admin",
    };
    accounts.push(defaultAdmin);
    localStorage.setItem("accounts", JSON.stringify(accounts));
  }

  // Lấy dữ liệu tracks từ localStorage
  let storedTracks = JSON.parse(localStorage.getItem("tracks")) || [];

  // Clear old data and force refresh with new song data
  localStorage.removeItem("tracks");
  storedTracks = [];

  // Nếu chưa có tracks trong localStorage, thêm dữ liệu mặc định
  if (!storedTracks.length) {
    storedTracks = [
      {
        Top_Music: [
          {
            id: 1,
            artist: "The Weeknd",
            nameMusic: "Blinding Lights",
            img: "../assets/1.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
          },
          {
            id: 2,
            artist: "Harry Styles",
            nameMusic: "Watermelon Sugar",
            img: "../assets/2.png",
            mp3: "https://samplesongs.netlify.app/Death%20Bed.mp3",
          },
          {
            id: 3,
            artist: "Dua Lipa",
            nameMusic: "Levitating",
            img: "../assets/3.png",
            mp3: "https://samplesongs.netlify.app/Faded.mp3",
          },
          {
            id: 4,
            artist: "Olivia Rodrigo",
            nameMusic: "Good 4 U",
            img: "../assets/4.png",
            mp3: "https://samplesongs.netlify.app/Perfect.mp3",
          },
          {
            id: 5,
            artist: "The Kid LAROI, Justin Bieber",
            nameMusic: "Stay",
            img: "../assets/5.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
          },
          {
            id: 6,
            artist: "Ed Sheeran",
            nameMusic: "Bad Habits",
            img: "../assets/6.png",
            mp3: "https://samplesongs.netlify.app/Bad%20Liar.mp3",
          },
          {
            id: 7,
            artist: "Lil Nas X",
            nameMusic: "Montero",
            img: "../assets/7.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
          },
          {
            id: 8,
            artist: "Olivia Rodrigo",
            nameMusic: "Drivers License",
            img: "../assets/8.png",
            mp3: "https://samplesongs.netlify.app/Cheap%20Thrills.mp3",
          },
          {
            id: 9,
            artist: "Justin Bieber ft. Daniel Caesar",
            nameMusic: "Peaches",
            img: "../assets/9.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
          },
          {
            id: 10,
            artist: "Lil Nas X, Jack Harlow",
            nameMusic: "Industry Baby",
            img: "../assets/10.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
          },
          {
            id: 11,
            artist: "Ed Sheeran",
            nameMusic: "Shivers",
            img: "../assets/11.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
          },
          {
            id: 12,
            artist: "Glass Animals",
            nameMusic: "Heat Waves",
            img: "../assets/12.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
          },
          {
            id: 13,
            artist: "Justin Bieber",
            nameMusic: "Ghost",
            img: "../assets/13.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
          },
          {
            id: 14,
            artist: "Taylor Swift",
            nameMusic: "Anti-Hero",
            img: "../assets/14.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
          },
          {
            id: 15,
            artist: "Harry Styles",
            nameMusic: "As It Was",
            img: "../assets/15.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
          },
        ],
      },
      {
        Top_All_Times: [
          {
            id: 16,
            artist: "Queen",
            nameMusic: "Bohemian Rhapsody",
            img: "../assets/album1.jpg.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
          },
          {
            id: 17,
            artist: "Michael Jackson",
            nameMusic: "Billie Jean",
            img: "../assets/album2.jpg.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3",
          },
          {
            id: 18,
            artist: "The Beatles",
            nameMusic: "Hey Jude",
            img: "../assets/album3.jpg.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3",
          },
          {
            id: 19,
            artist: "Led Zeppelin",
            nameMusic: "Stairway to Heaven",
            img: "../assets/album4.jpg.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3",
          },
          {
            id: 20,
            artist: "Pink Floyd",
            nameMusic: "Hotel California",
            img: "../assets/album5.jpg.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3",
          },
          {
            id: 21,
            artist: "Bob Dylan",
            nameMusic: "Like a Rolling Stone",
            img: "../assets/album6.jpg.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-21.mp3",
          },
        ],
      },
      {
        Trending: [
          {
            id: 22,
            artist: "Bruno Mars",
            nameMusic: "Flowers",
            img: "../assets/1.png",
            mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-22.mp3",
          },
          {
            id: 23,
            artist: "SZA",
            nameMusic: "Kill Bill",
            img: "../assets/2.png",
            mp3: "https://samplesongs.netlify.app/Faded.mp3",
          },
          {
            id: 24,
            artist: "Post Malone",
            nameMusic: "Chemical",
            img: "../assets/3.png",
            mp3: "https://samplesongs.netlify.app/Hate%20Me.mp3",
          },
          {
            id: 25,
            artist: "Ariana Grande",
            nameMusic: "Yes, And?",
            img: "../assets/4.png",
            mp3: "https://samplesongs.netlify.app/Perfect.mp3",
          },
        ],
      },
    ];
    localStorage.setItem("tracks", JSON.stringify(storedTracks));
  }

  // Hàm cập nhật danh sách bài hát
  function updateSongLists(tracksData) {
    // Weekly Top 15
    const top15Container = document.querySelector("#allTop15");
    const top15Songs = tracksData.find((cat) => cat.Top_Music)?.Top_Music || [];
    top15Container.innerHTML = "";
    const rows = [];
    for (let i = 0; i < top15Songs.length; i += 5) {
      const row = document.createElement("div");
      row.id = "top15Row";
      top15Songs.slice(i, i + 5).forEach((song, index) => {
        const item = document.createElement("div");
        item.style.display = "flex";
        item.setAttribute("onclick", `playSong(${song.id})`);
        item.innerHTML = `
          <h2 id="top15Small">${(i + index + 1)
            .toString()
            .padStart(2, "0")}</h2>
          <div><img src="${song.img}" alt="${song.nameMusic}"></div>
          <div>
            <div class="songTitle">${song.nameMusic}</div>
            <div class="artistName">${song.artist}</div>
          </div>
          <div class="songDuration">5:10</div>
          <div class="moreOptions">...</div>
        `;
        row.appendChild(item);
      });
      rows.push(row);
    }
    rows.forEach((row) => top15Container.appendChild(row));

    // Top Tracks of All Time
    const topAllTimesRow = document.querySelector("#topAllTimesRow");
    const topAllTimesSongs =
      tracksData.find((cat) => cat.Top_All_Times)?.Top_All_Times || [];
    topAllTimesRow.innerHTML = "";
    topAllTimesSongs.forEach((song) => {
      const item = document.createElement("div");
      item.className = "topAllTimesItem";
      item.setAttribute("onclick", `playSong(${song.id})`);
      item.innerHTML = `
        <img src="${song.img}" alt="${song.nameMusic}">
        <div class="songTitle">${song.nameMusic}</div>
        <div class="artistName">${song.artist}</div>
      `;
      topAllTimesRow.appendChild(item);
    });

    // Trending Tracks
    const trendingRow = document.querySelector(".trendingRow");
    const trendingSongs =
      tracksData.find((cat) => cat.Trending)?.Trending || [];
    trendingRow.innerHTML = "";
    trendingSongs.forEach((song) => {
      const item = document.createElement("div");
      item.className = "trendingItem";
      item.setAttribute("onclick", `playSong(${song.id})`);
      item.innerHTML = `
        <img src="${song.img}" alt="${song.nameMusic}">
        <div class="trackInfo">
          <div class="songTitle">${song.nameMusic}</div>
          <div class="artistName">${song.artist}</div>
        </div>
        <div class="songDuration">5:10</div>
      `;
      trendingRow.appendChild(item);
    });
  }

  updateSongLists(storedTracks);

  // Logic trình phát nhạc
  const audio = new Audio();
  let currentSongId = 1;

  window.playSong = function (id) {
    let song;
    for (const category of storedTracks) {
      if (category.Top_Music)
        song = song || category.Top_Music.find((item) => item.id === id);
      if (category.Top_All_Times)
        song = song || category.Top_All_Times.find((item) => item.id === id);
      if (category.Trending)
        song = song || category.Trending.find((item) => item.id === id);
    }

    if (!song) {
      console.error("Song not found with id:", id);
      return;
    }

    currentSongId = id;
    document.querySelector(".player-album-img img").src = song.img;
    document.querySelector(".player-song-info h6").textContent = song.nameMusic;
    document.querySelector(".player-song-info p").textContent = song.artist;
    audio.src = song.mp3;

    console.log("Playing song:", song.nameMusic, "by", song.artist);

    audio.play().then(() => {
      // Update play button state
      const playBtn = document.querySelector(".play-btn");
      if (playBtn) {
        playBtn.querySelector("i").classList.remove("bi-play-fill");
        playBtn.querySelector("i").classList.add("bi-pause-fill");
      }
    }).catch(() => {
      // Không hiển thị thông báo lỗi nữa vì nhạc đã có thể phát được
      console.log("Auto-play prevented by browser, waiting for user interaction");
    });
  };

  playSong(1);

  // Nút play/pause
  const playBtn = document.querySelector(".play-btn");
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        // Nếu chưa có src, phát bài đầu tiên
        if (!audio.src || audio.src === "") {
          playSong(1);
          return;
        }

        audio.play().then(() => {
          playBtn.querySelector("i").classList.remove("bi-play-fill");
          playBtn.querySelector("i").classList.add("bi-pause-fill");
        }).catch(() => {
          console.log("Play prevented by browser - trying first song");
          playSong(1);
        });
      } else {
        audio.pause();
        playBtn.querySelector("i").classList.remove("bi-pause-fill");
        playBtn.querySelector("i").classList.add("bi-play-fill");
      }
    });
  }

  // Nút previous/next
  const prevBtn = document.querySelector(
    ".player-btn i.bi-skip-start-fill"
  )?.parentNode;
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      let newId = currentSongId - 1;
      if (currentSongId >= 1 && currentSongId <= 15) {
        if (newId < 1) newId = 15;
      } else if (currentSongId >= 16 && currentSongId <= 21) {
        if (newId < 16) newId = 21;
      } else if (currentSongId >= 22 && currentSongId <= 25) {
        if (newId < 22) newId = 25;
      }
      playSong(newId);
    });
  }

  const nextBtn = document.querySelector(
    ".player-btn i.bi-skip-end-fill"
  )?.parentNode;
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      let newId = currentSongId + 1;
      if (currentSongId >= 1 && currentSongId <= 15) {
        if (newId > 15) newId = 1;
      } else if (currentSongId >= 16 && currentSongId <= 21) {
        if (newId > 21) newId = 16;
      } else if (currentSongId >= 22 && currentSongId <= 25) {
        if (newId > 25) newId = 22;
      }
      playSong(newId);
    });
  }

  // Cập nhật thanh tiến trình
  audio.addEventListener("timeupdate", () => {
    const currentTime = document.querySelector(".current-time");
    const totalTime = document.querySelector(".total-time");
    const progressBar = document.querySelector(".progress-bar");

    if (audio.duration && !isNaN(audio.duration)) {
      const currentMinutes = Math.floor(audio.currentTime / 60);
      const currentSeconds = Math.floor(audio.currentTime % 60);
      const totalMinutes = Math.floor(audio.duration / 60);
      const totalSeconds = Math.floor(audio.duration % 60);

      if (currentTime) {
        currentTime.textContent = `${currentMinutes}:${currentSeconds < 10 ? "0" : ""
          }${currentSeconds}`;
      }
      if (totalTime) {
        totalTime.textContent = `${totalMinutes}:${totalSeconds < 10 ? "0" : ""
          }${totalSeconds}`;
      }
      if (progressBar) {
        progressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
      }
    } else {
      // Nếu duration chưa sẵn sàng, hiển thị 0:00
      if (currentTime) currentTime.textContent = "0:00";
      if (totalTime) totalTime.textContent = "0:00";
      if (progressBar) progressBar.style.width = "0%";
    }
  });

  // Xử lý khi metadata được tải
  audio.addEventListener("loadedmetadata", () => {
    const totalTime = document.querySelector(".total-time");
    if (totalTime && audio.duration && !isNaN(audio.duration)) {
      const totalMinutes = Math.floor(audio.duration / 60);
      const totalSeconds = Math.floor(audio.duration % 60);
      totalTime.textContent = `${totalMinutes}:${totalSeconds < 10 ? "0" : ""
        }${totalSeconds}`;
    }
  });

  // Click progress bar để tua nhạc
  const progressContainer = document.querySelector(".progress");
  if (progressContainer) {
    progressContainer.addEventListener("click", (e) => {
      if (audio.duration) {
        const rect = progressContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const clickPercent = clickX / width;
        audio.currentTime = clickPercent * audio.duration;
      }
    });
  }

  // Tự động phát bài tiếp theo
  audio.addEventListener("ended", () => {
    let newId = currentSongId + 1;
    if (currentSongId >= 1 && currentSongId <= 15) {
      if (newId > 15) newId = 1;
    } else if (currentSongId >= 16 && currentSongId <= 21) {
      if (newId > 21) newId = 16;
    } else if (currentSongId >= 22 && currentSongId <= 25) {
      if (newId > 25) newId = 22;
    }
    playSong(newId);
  });

  // Xử lý âm lượng
  const volumeBtn = document.querySelector(
    ".player-option-btn i.bi-volume-up"
  )?.parentNode;
  if (volumeBtn) {
    volumeBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      volumeBtn.querySelector("i").classList.toggle("bi-volume-mute");
      volumeBtn.querySelector("i").classList.toggle("bi-volume-up");
    });
  }

  // Chức năng tìm kiếm
  function searchSongs() {
    const searchTerm = searchInput.value
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
    const top15Items = document.querySelectorAll("#top15Row > div");
    const topAllTimesItems = document.querySelectorAll(".topAllTimesItem");
    const trendingItems = document.querySelectorAll(".trendingItem");

    const top15Songs =
      storedTracks.find((cat) => cat.Top_Music)?.Top_Music || [];
    top15Items.forEach((item, index) => {
      const song = top15Songs[index];
      if (song) {
        const title = song.nameMusic.toLowerCase();
        const artist = song.artist.toLowerCase();
        item.style.display =
          title.includes(searchTerm) || artist.includes(searchTerm)
            ? "flex"
            : "none";
      }
    });

    const topAllTimesSongs =
      storedTracks.find((cat) => cat.Top_All_Times)?.Top_All_Times || [];
    topAllTimesItems.forEach((item, index) => {
      const song = topAllTimesSongs[index];
      if (song) {
        const title = song.nameMusic.toLowerCase();
        const artist = song.artist.toLowerCase();
        item.style.display =
          title.includes(searchTerm) || artist.includes(searchTerm)
            ? "block"
            : "none";
      }
    });

    const trendingSongs =
      storedTracks.find((cat) => cat.Trending)?.Trending || [];
    trendingItems.forEach((item, index) => {
      const song = trendingSongs[index];
      if (song) {
        const title = song.nameMusic.toLowerCase();
        const artist = song.artist.toLowerCase();
        item.style.display =
          title.includes(searchTerm) || artist.includes(searchTerm)
            ? "flex"
            : "none";
      }
    });
  }

  const searchInput = document.querySelector(".search-input");
  const searchBtn = document.querySelector(".search-btn");
  if (searchInput) searchInput.addEventListener("input", searchSongs);
  if (searchBtn) searchBtn.addEventListener("click", searchSongs);

  // Carousel
  const leftBtn = document.querySelector(".leftBtn");
  const rightBtn = document.querySelector(".rightBtn");
  const topAllTimesRow = document.querySelector(".topAllTimesRow");
  if (leftBtn && rightBtn && topAllTimesRow) {
    leftBtn.addEventListener("click", () => {
      topAllTimesRow.scrollBy({ left: -300, behavior: "smooth" });
    });
    rightBtn.addEventListener("click", () => {
      topAllTimesRow.scrollBy({ left: 300, behavior: "smooth" });
    });
  }

  // Dọn dẹp sự kiện
  window.addEventListener("unload", () => {
    audio.pause();
    audio.src = "";
    if (playBtn) playBtn.removeEventListener("click", () => { });
    if (prevBtn) prevBtn.removeEventListener("click", () => { });
    if (nextBtn) nextBtn.removeEventListener("click", () => { });
  });
});
// Active link
const links = document.querySelectorAll(".sidebar a");
const currentPage = window.location.pathname.split("/").pop();
links.forEach((link) => {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("active");
  }
});

// Sidebar toggle
const sidebar = document.querySelector(".sidebar");
const chevronBtn = document.querySelector(".sidebar-chevorn a");
const mainContent = document.querySelector(".container");
const header = document.querySelector("header");
let isSidebarExpanded = false;

if (chevronBtn) {
  chevronBtn.addEventListener("click", () => {
    isSidebarExpanded = !isSidebarExpanded;
    if (isSidebarExpanded) {
      sidebar.classList.add("expanded");
      mainContent?.classList.add("expanded");
      header.classList.add("expanded");
      chevronBtn
        .querySelector("i")
        .classList.replace("fa-chevron-right", "fa-chevron-left");
    } else {
      sidebar.classList.remove("expanded");
      mainContent?.classList.remove("expanded");
      header.classList.remove("expanded");
      chevronBtn
        .querySelector("i")
        .classList.replace("fa-chevron-left", "fa-chevron-right");
    }
  });
}

// Modal Toggling and Music Player Visibility
const modalLogin = document.querySelector(".modalLogin");
const modalRegister = document.querySelector(".modalRegister");
const musicPlayer = document.querySelector(".music-player");

const toggleMusicPlayerVisibility = () => {
  if (
    (modalLogin && modalLogin.classList.contains("show")) ||
    (modalRegister && modalRegister.classList.contains("show"))
  ) {
    musicPlayer?.classList.add("hidden");
  } else {
    musicPlayer?.classList.remove("hidden");
  }
};

// Authentication Functions
function updateAuthButtons() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const authContainer = document.querySelector(
    "header .d-flex.align-items-center > div:last-child"
  );
  let loginBtn = document.querySelector(".login-btn, .logout-btn");
  const registerBtn = document.querySelector(".register-btn");

  // Remove existing welcome message
  const welcomeMessage = authContainer.querySelector("span.me-2");
  if (welcomeMessage) welcomeMessage.remove();

  if (currentUser) {
    if (registerBtn) registerBtn.style.display = "none";
    if (loginBtn) {
      loginBtn.textContent = "Logout";
      loginBtn.classList.remove("login-btn");
      loginBtn.classList.add("logout-btn");
      const newLoginBtn = loginBtn.cloneNode(true);
      loginBtn.parentNode.replaceChild(newLoginBtn, loginBtn);
      newLoginBtn.addEventListener("click", handleLogout);
    }
    const welcomeSpan = document.createElement("span");
    welcomeSpan.className = "me-2";
    welcomeSpan.textContent = `Welcome, ${currentUser.fullName}`;
    authContainer.insertBefore(welcomeSpan, authContainer.firstChild);
  } else {
    if (registerBtn) registerBtn.style.display = "inline-block";
    if (loginBtn && loginBtn.classList.contains("logout-btn")) {
      loginBtn.textContent = "Login";
      loginBtn.classList.remove("logout-btn");
      loginBtn.classList.add("login-btn");
      const newLoginBtn = loginBtn.cloneNode(true);
      loginBtn.parentNode.replaceChild(newLoginBtn, loginBtn);
      loginBtn = newLoginBtn;
    }
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (modalLogin) {
          modalLogin.classList.add("show");
          modalLogin.style.display = "flex";
          toggleMusicPlayerVisibility();
        } else {
          Swal.fire("Error!", "Login modal not found.", "error");
        }
      });
    }
  }

  const newRegisterBtn = document.querySelector(".register-btn");
  if (newRegisterBtn) {
    newRegisterBtn.addEventListener("click", () => {
      if (modalRegister) {
        modalRegister.classList.add("show");
        modalRegister.style.display = "flex";
        toggleMusicPlayerVisibility();
      } else {
        Swal.fire("Error!", "Register modal not found.", "error");
      }
    });
  }
}

function handleLogout() {
  Swal.fire({
    title: "Are you sure?",
    text: "You will be logged out of your account.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, log out",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("currentUser");
      Swal.fire(
        "Logged out!",
        "You have been successfully logged out.",
        "success"
      );
      updateAuthButtons();
      // Reset search
      const searchInput = document.querySelector(".search-input");
      if (searchInput) searchInput.value = "";
      document.querySelectorAll("#top15Row > div").forEach((el) => {
        el.style.display = "flex";
      });
      document.querySelectorAll(".topAllTimesItem").forEach((el) => {
        el.style.display = "block";
      });
      document.querySelectorAll(".trendingItem").forEach((el) => {
        el.style.display = "flex";
      });
    }
  });
}

// Login Modal
const loginForm = document.querySelector(".formLogin");
const forgotPasswordLink = document.querySelector(
  ".modalLogin .checkbox-forgot p"
);
const registerLink = document.querySelector(".formLogin a");

if (modalLogin) {
  modalLogin.addEventListener("click", (e) => {
    if (e.target === modalLogin) {
      modalLogin.classList.remove("show");
      modalLogin.style.display = "none";
      toggleMusicPlayerVisibility();
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      Swal.fire("Error!", "Please enter a valid email address.", "error");
      return;
    }
    if (!password) {
      Swal.fire("Error!", "Please enter a password.", "error");
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    const user = accounts.find(
      (account) => account.email === email && account.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      Swal.fire("Success!", "Logged in successfully.", "success").then(() => {
        modalLogin.classList.remove("show");
        modalLogin.style.display = "none";
        loginForm.reset();
        toggleMusicPlayerVisibility();
        updateAuthButtons();
        if (user.role === "Admin") {
          window.location.href = "Admin-page.html";
        }
      });
    } else {
      Swal.fire("Error!", "Invalid email or password.", "error");
    }
  });
}

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener("click", (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Forgot Password",
      text: "Please contact support at shadowsgamer371@gmail.com to reset your password.",
      icon: "info",
    });
  });
}

if (registerLink) {
  registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    modalLogin.classList.remove("show");
    modalLogin.style.display = "none";
    if (modalRegister) {
      modalRegister.classList.add("show");
      modalRegister.style.display = "flex";
      toggleMusicPlayerVisibility();
    }
  });
}

// Register Modal
const registerForm = document.querySelector(".formRegister");
const loginLink = document.querySelector(".formRegister a");

if (modalRegister) {
  modalRegister.addEventListener("click", (e) => {
    if (e.target === modalRegister) {
      modalRegister.classList.remove("show");
      modalRegister.style.display = "none";
      toggleMusicPlayerVisibility();
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email1").value.trim();
    const password1 = document.getElementById("password1").value.trim();
    const password2 = document.getElementById("password2").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!name || !email || !password1 || !password2) {
      Swal.fire("Error!", "Please fill in all fields.", "error");
      return;
    }
    if (!emailRegex.test(email)) {
      Swal.fire("Error!", "Please enter a valid email address.", "error");
      return;
    }
    if (!passwordRegex.test(password1)) {
      Swal.fire(
        "Error!",
        "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character.",
        "error"
      );
      return;
    }
    if (password1 !== password2) {
      Swal.fire("Error!", "Passwords do not match.", "error");
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    if (accounts.some((account) => account.email === email)) {
      Swal.fire("Error!", "This email is already registered.", "error");
      return;
    }

    const newAccount = {
      accountId: `TK${Math.floor(Math.random() * 1000000)
        .toString()
        .padStart(6, "0")}`,
      fullName: name,
      email,
      password: password1,
      dob: "",
      phone: "",
      hometown: "",
      role: "Users",
    };

    accounts.push(newAccount);
    localStorage.setItem("accounts", JSON.stringify(accounts));
    localStorage.setItem("currentUser", JSON.stringify(newAccount));

    Swal.fire(
      "Success!",
      "Registered successfully. You are now logged in.",
      "success"
    ).then(() => {
      modalRegister.classList.remove("show");
      modalRegister.style.display = "none";
      registerForm.reset();
      toggleMusicPlayerVisibility();
      updateAuthButtons();
    });
  });
}

if (loginLink) {
  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    modalRegister.classList.remove("show");
    modalRegister.style.display = "none";
    const modalLogin = document.querySelector(".modalLogin");
    if (modalLogin) {
      modalLogin.classList.add("show");
      modalLogin.style.display = "flex";
      toggleMusicPlayerVisibility();
    }
  });
}

// Initialize header buttons
updateAuthButtons();
