const creators = [
  {
    name: "Shem Thairu",
    followerCount: 100000,
    year: 1,
    image: "/images/shem.jpg",
  },
  {
    name: "Kevooo",
    followerCount: 19,
    year: 2,
    image: "/images/shem.jpg",
  },
  {
    name: "Dennis George",
    followerCount: 500000,
    year: 3,
    image: "/images/shem.jpg",
  },
  {
    name: "Migichi Peter",
    followerCount: 100,
    year: 4,
    image: "/images/shem.jpg",
  },
];

// camel-case
const creatorsGrid = document.querySelector(".creators-grid");

creatorsGrid.innerHTML = creators
  .map(
    (creator) => `<div class="creator-card">
                  <img src=${creator.image} alt="creator photo" />
                  <div class="creator-details">
                    <p class="creator-name">${creator.name}</p>
                    <p class="follower-count">${creator.followerCount} followers</p>
                    <p class="creator-year">year ${creator.year}</p>
                  </div>
                  <button>vote</button>
                </div>
                `,
  )
  .join("");
