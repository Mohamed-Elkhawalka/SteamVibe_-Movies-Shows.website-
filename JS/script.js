let faqBtn = document.querySelectorAll(".plusminus");
let switchBtn = document.querySelector(".pricing-btns");
let switchBtn2 = document.querySelector(".plans-mobile .pricing-switcher");
let featuresBtn = document.querySelector(".plans-mobile");
let viewElement = document.querySelector(".media-cards");
let sidenav = document.getElementById('sidenav-1');

if (sidenav) {
  const sidenavInstance = new mdb.Sidenav(sidenav, {
    hidden: true,
    mode: 'over',
    right: true
  });
}

if (viewElement) {
  viewElement.addEventListener("click", function (e) {
    if (e.target.closest(".shows_btn")) {
      viewElement.innerHTML = `
    <div class="switch">
      <button class="wainting_btn movies_btn">Movies</button>
      <button class="working_btn shows_btn">Shows</button>
    </div>
    <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title categories-title">Our Genres</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards">
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/Punch.png" alt="" />
                <img src="../images/balck panther.png" alt="" />
                <img src="../images/the Batman.png" alt="" />
                <img src="../images/Expendables 2.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="category-card-title text1">Action</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/ARCHER.png" alt="" />
                <img src="../images/Jungle Cruise.png" alt="" />
                <img src="../images/Jack the giant slayer.png" alt="" />
                <img src="../images/The Golden Compass.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="category-card-title text1">Adventure</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/Good Newwz.png" alt="" />
                <img src="../images/Central Intelligence.png" alt="" />
                <img src="../images/Bhool Bhulaiyaa.png" alt="" />
                <img src="../images/Udanchhoo.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="category-card-title text1">Comedy</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/Family Drama.png" alt="" />
                <img src="../images/Joker.png" alt="" />
                <img src="../images/painkillers.png" alt="" />
                <img src="../images/BHOLAA.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="category-card-title text1">Drama</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/US.png" alt="" />
                <img src="../images/scream.png" alt="" />
                <img src="../images/The FleshEater.png" alt="" />
                <img src="../images/The Human Centipdede.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="category-card-title text1">Horror</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title categories-title">Popular Top 10 In Genres</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards">
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/wanda vision.png" alt="" />
                <img src="../images/avengers end game (2).png" alt="" />
                <img src="../images/Stranger things (2).png" alt="" />
                <img src="../images/arrow.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Action</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/ARCHER.png" alt="" />
                <img src="../images/Jungle Cruise.png" alt="" />
                <img src="../images/immortals.png" alt="" />
                <img src="../images/movie.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Adventure</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/Central Intelligence.png" alt="" />
                <img src="../images/Pagal pant.png" alt="" />
                <img src="../images/Nanu jaanu.png" alt="" />
                <img src="../images/Brides maids.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Comedy</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/the dark society.png" alt="" />
                <img src="../images/Moonlight2.png" alt="" />
                <img src="../images/the hole.png" alt="" />
                <img src="../images/tenet.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Drama</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">Trending Shows Now</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards gap1">
            <div class="category-card card2">
              <img
                class="movie_img2"
                src="../images/Stranger things (3).png"
                alt=""
              />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  8h 20min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  5 Season
                </div>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img2" src="../images/Money heist.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  12h 23min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  5 Season
                </div>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img2" src="../images/Lucifer.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  14h 30min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  3 Season
                </div>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img2" src="../images/the gray man.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  7h 40min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  2 Season
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">New Released Shows</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards gap1">
            <div class="category-card card2">
              <img class="movie_img2" src="../images/High town.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  12h 23min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  5 Season
                </div>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img2" src="../images/Mirzapur.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  7h 40min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  2 Season
                </div>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img2" src="../images/Breathe.png  " alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  8h 20min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  4 Season
                </div>
              </div>
            </div>
            <div class="category-card card2">
              <img
                class="movie_img2"
                src="../images/peckey blinders.png"
                alt=""
              />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  10h 30min
                </p>
                <div class="text1 rating">
                  <img src="../images/layers_icon.png" alt="" />
                  2 Season
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">Must - Watch Shows</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards gap1">
            <div class="category-card card2 card_mobile">
              <img class="movie_img1" src="../images/Duranga.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 42min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/half_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
            <div class="category-card card2 card_mobile">
              <img
                class="movie_img1"
                src="../images/Money heist (2).png"
                alt=""
              />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 42min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
            <div class="category-card card2 card_mobile">
              <img class="movie_img1" src="../images/Mai.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 42min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/empty_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
            <div
              class="category-card card2 card_mobile"
              onclick="window.location.href = 'shows.html'"
            >
              <img
                class="movie_img1"
                src="../images/Stranger things (3).png"
                alt=""
              />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 42min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/half_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (e.target.closest(".movies_btn")) {
      viewElement.innerHTML = `
    <div class="switch">
          <button class="working_btn movies_btn">Movies</button>
          <button class="wainting_btn shows_btn">Shows</button>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">Our Genres</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards">
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/Punch.png" alt="" />
                <img src="../images/balck panther.png" alt="" />
                <img src="../images/the Batman.png" alt="" />
                <img src="../images/Expendables 2.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="text1 category-card-title text_size1">Action</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/ARCHER.png" alt="" />
                <img src="../images/Jungle Cruise.png" alt="" />
                <img src="../images/Jack the giant slayer.png" alt="" />
                <img src="../images/The Golden Compass.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="text1 category-card-title text_size1">Adventure</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/Good Newwz.png" alt="" />
                <img src="../images/Central Intelligence.png" alt="" />
                <img src="../images/Bhool Bhulaiyaa.png" alt="" />
                <img src="../images/Udanchhoo.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="text1 category-card-title text_size1">Comedy</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/Family Drama.png" alt="" />
                <img src="../images/Joker.png" alt="" />
                <img src="../images/painkillers.png" alt="" />
                <img src="../images/BHOLAA.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="text1 category-card-title text_size1">Drama</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="category-card">
              <div class="category-card-imgs">
                <img src="../images/US.png" alt="" />
                <img src="../images/scream.png" alt="" />
                <img src="../images/The FleshEater.png" alt="" />
                <img src="../images/The Human Centipdede.png" alt="" />
              </div>
              <div class="category-card-footer">
                <p class="text1 category-card-title text_size1">Horror</p>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">Popular Top 10 In Genres</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards">
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/freedom.png" alt="" />
                <img src="../images/Baieti rai.png" alt="" />
                <img src="../images/gunman.png" alt="" />
                <img src="../images/iron man 3.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Action</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/ARCHER.png" alt="" />
                <img src="../images/Jungle Cruise.png" alt="" />
                <img src="../images/immortals.png" alt="" />
                <img src="../images/movie.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Adventure</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/Central Intelligence.png" alt="" />
                <img src="../images/Pagal pant.png" alt="" />
                <img src="../images/Nanu jaanu.png" alt="" />
                <img src="../images/Brides maids.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Comedy</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
            <div class="card1 category-card">
              <div class="category-card-imgs">
                <img src="../images/the dark society.png" alt="" />
                <img src="../images/Moonlight2.png" alt="" />
                <img src="../images/the hole.png" alt="" />
                <img src="../images/tenet.png" alt="" />
              </div>
              <div class="category-card-footer">
                <div class="cardtitle">
                  <p class="text1 Top-10">Top 10 In</p>
                  <p class="text1 category-card-title">Drama</p>
                </div>
                <img src="../images/right arrow icon2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">Trending Now</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards gap1">
            <div class="category-card card2">
              <img class="movie_img" src="../images/Morbius.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 30min
                </p>
                <p class="view text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-eye-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
                    <path
                      d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"
                    />
                  </svg>
                  2K
                </p>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/Bhaijan.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 57min
                </p>
                <p class="view text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-eye-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
                    <path
                      d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"
                    />
                  </svg>
                  1.5K
                </p>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/Bhari.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  2h 10min
                </p>
                <p class="view text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-eye-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
                    <path
                      d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"
                    />
                  </svg>
                  1.8K
                </p>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/Pathan.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  2h 20min
                </p>
                <p class="view text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-eye-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
                    <path
                      d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"
                    />
                  </svg>
                  3K
                </p>
              </div>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/ant-man.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 42min
                </p>
                <p class="view text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-eye-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
                    <path
                      d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"
                    />
                  </svg>
                  5K
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">New Releases</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards gap1">
            <div class="category-card card2">
              <img class="movie_img" src="../images/Adipurush.png" alt="" />
              <p class="text1 release-date">Released at 14 April 2023</p>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/gunman.png" alt="" />
              <p class="text1 release-date">Released at 22 April 2023</p>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/sin city.png" alt="" />
              <p class="text1 release-date">Released at 13 April 2023</p>
            </div>
            <div class="category-card card2">
              <img
                class="movie_img"
                src="../images/the tomorrow war.png"
                alt=""
              />
              <p class="text1 release-date">Released at 19 April 2023</p>
            </div>
            <div class="category-card card2">
              <img class="movie_img" src="../images/Misfire.png" alt="" />
              <p class="text1 release-date">Released at 11 April 2023</p>
            </div>
          </div>
        </div>
        <div class="cards-section">
          <div class="section-header">
            <p class="heading section-title">Must - Watch Movies</p>
            <div class="slider">
              <button class="slider-btn">
                <img src="../images/left arrow icon.png" alt="" />
              </button>
              <div class="slider-indicators">
                <div class="slider-indicator-active"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
                <div class="slider-indicator"></div>
              </div>
              <button class="slider-btn">
                <img src="../images/right arrow icon.png" alt="" />
              </button>
            </div>
          </div>
          <div class="section-cards gap1">
            <div class="category-card card2 card_mobile">
              <img class="movie_img1" src="../images/Kantara.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 57min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/half_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
            <div class="category-card card2 card_mobile">
              <img class="movie_img1" src="../images/Pushba 2.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 30min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/empty_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
            <div class="category-card card2 card_mobile">
              <img
                class="movie_img1"
                src="../images/blade runner 2049.png"
                alt=""
              />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  1h 42min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/half_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
            <div class="category-card card2 card_mobile">
              <img class="movie_img1" src="../images/Adipurush.png" alt="" />
              <div class="category-card-footer">
                <p class="movie_length text1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-clock-fill"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
                    />
                  </svg>
                  2h 10min
                </p>
                <div class="rating text1">
                  <div class="starscontainer">
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/full_star.png" alt="" />
                    <img src="../images/empty_star.png" alt="" />
                  </div>
                  20K
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }
  });
}

if (switchBtn2) {
  switchBtn2.addEventListener("click", (e) => {
    const clicked = e.target.closest(".wainting_btn");
    if (!clicked) return;
    const currentActive = switchBtn2.querySelector(".working_btn");
    if (currentActive) {
      currentActive.classList.replace("working_btn", "wainting_btn");
    }
    clicked.classList.replace("wainting_btn", "working_btn");
  });
}

if (featuresBtn) {
  featuresBtn.addEventListener("click", (e) => {
    const clicked = e.target;
    if (clicked.classList.contains("basic_btn")) {
      featuresBtn.querySelector(".price").innerText = "$9.99/Month";
      featuresBtn.querySelector(".content").innerText =
        "Access to a wide selection of movies and shows, including some new releases.";
      featuresBtn.querySelector(".Devices").innerText =
        "Watch on one device simultaneously";
      featuresBtn.querySelector(".HDR").innerText = "No";
      featuresBtn.querySelector(".Dolby_Atmos").innerText = "No";
      featuresBtn.querySelector(".AD_Free").innerText = "No";
      featuresBtn.querySelector(".offlineviewing").innerText = "No";
      featuresBtn.querySelector(".familysharing").innerText = "No";
    } else if (clicked.classList.contains("premium_btn")) {
      featuresBtn.querySelector(".price").innerText = "$14.99/Month";
      featuresBtn.querySelector(".content").innerText =
        "Access to a widest selection of movies and shows, including all new releases and Offline Viewing";
      featuresBtn.querySelector(".Devices").innerText =
        "Watch on Four device simultaneously";
      featuresBtn.querySelector(".HDR").innerText = "Yes";
      featuresBtn.querySelector(".Dolby_Atmos").innerText = "Yes";
      featuresBtn.querySelector(".AD_Free").innerText = "Yes";
      featuresBtn.querySelector(".offlineviewing").innerText =
        "Yes, for all titles.";
      featuresBtn.querySelector(".familysharing").innerText =
        "Yes, up to 6 family members.";
    } else {
      featuresBtn.querySelector(".price").innerText = "$12.99/Month";
      featuresBtn.querySelector(".content").innerText =
        "Access to a wider selection of movies and shows, including most new releases and exclusive content";
      featuresBtn.querySelector(".Devices").innerText =
        "Watch on Two device simultaneously";
      featuresBtn.querySelector(".HDR").innerText = "Yes";
      featuresBtn.querySelector(".Dolby_Atmos").innerText = "Yes";
      featuresBtn.querySelector(".AD_Free").innerText = "Yes";
      featuresBtn.querySelector(".offlineviewing").innerText =
        "Yes, for select titles.";
      featuresBtn.querySelector(".familysharing").innerText =
        "Yes, up to 5 family members.";
    }
  });
}

if (faqBtn) {
  faqBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      const QuestionContainer = btn.closest(".faq-card");
      QuestionContainer.classList.toggle("active");
    });
  });
}

if (switchBtn) {
  switchBtn.addEventListener("click", (e) => {
    const clicked = e.target.closest(".wainting_btn");
    if (!clicked) return;
    const inactive = switchBtn.querySelector(".wainting_btn");
    const active = switchBtn.querySelector(".working_btn");
    inactive.classList.replace("wainting_btn", "working_btn");
    active.classList.replace("working_btn", "wainting_btn");
  });
}
