const recipes = [
  {
    title: "French Onion Soup",
    img: "Image/photo-1.png",
    description: "kkkkkkkkkkkkkkkkkkkkkkkk",
    rating: 4.7,
    reviews: 267,
    prepTime: 60,
    cookTime: 60,
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "1/2 cup white wine",
      "1 liter beef broth",
      "4 tablespoons butter",
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes.",
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
  },

  {
    title: "Chicken Alfredo Pasta",
    rating: 4.8,
    reviews: 421,
    img: "Image/photo-2.png",
    description: "ssssssssssssssssssssssssssssssssss",
    prepTime: 40,
    cookTime: 30,
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    ingredients: [
      "250g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 tablespoons butter",
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken.",
      "Serve hot with parsley.",
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg",
    },
  },

  {
    title: "Beef Tacos",
    rating: 4.2,
    reviews: 310,
    img: "Image/photo-3.png",
    description: "iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii",
    prepTime: 50,
    cookTime: 15,
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 small tortillas",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese",
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately.",
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg",
    },
  },

  {
    title: "Vegetable Stir Fry",
    rating: 4.6,
    reviews: 189,
    img: "Image/photo-4.png",
    description: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
    prepTime: 20,
    cookTime: 10,
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    ingredients: [
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles.",
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg",
    },
  },

  {
    title: "Margherita Pizza",
    rating: 4.9,
    reviews: 502,
    img: "Image/photo-5.png",
    description: "oooooooooooooooooooooooooooooooooooo",
    prepTime: 25,
    cookTime: 15,
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving.",
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg",
    },
  },
];
var lastnum = 10;
function change() {
  var i = 50;
  do {
    i = Math.floor(Math.random() * 5);
  } while (i == lastnum);
  lastnum = i;
  if (i === 0) {
    document.getElementById("demo").innerHTML = `<div class="container">
        <section class="rounded-5 overflow-hidden m-4 row">
          <div class="col-12 col-xl-5 p-0 position-relative h-100">
            <img
              src="${recipes[i].img}"
              class="w-100 h-100 object-fit-cover"
              alt="food img"
            />
            <div
              class="rating position-absolute py-2 px-3 rounded-pill bg-white"
            >
              <i class="fa-solid fa-star text-warning me-2"></i>
              <span class="fw-semibold me-2">${recipes[i].rating}</span>
              <span class="text-secondary">(${recipes[i].reviews} reviews)</span>
            </div>
            <div
              class="container-fluid p-4 bg-white rounded-4 img-bottom position-absolute"
            >
              <div class="row text-center">
                <div class="col-4">
                  <i class="fa-solid fa-clock text-orange fa-xl"></i>
                  <p class="text-secondary mb-0">Prep Time</p>
                  <p class="fw-bold mb-0">${recipes[i].prepTime} min</p>
                </div>
                <div class="col-4">
                  <i class="fa-solid fa-fire-burner text-danger fa-xl"></i>
                  <p class="text-secondary mb-0">Cook Time</p>
                  <p class="fw-bold mb-0">${recipes[i].cookTime} min</p>
                </div>
                <div class="col-4">
                  <i class="fa-solid fa-users text-primary fa-xl"></i>
                  <p class="text-secondary mb-0">Servings</p>
                  <p class="fw-bold mb-0">${recipes[i].servings} people</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-xl-7 p-4 bg-white p-3 p-xl-5 overflow-y-auto h">
            <div class="">
              <div class="d-flex justify-content-between align-items-center">
                <div class="">
                  <div class="spans">
                    <span class="one fw-semibold me-2">${recipes[i].level}</span>
                    <span class="two fw-semibold ms-1">${recipes[i].cuisine}</span>
                  </div>
                  <h3 class="fw-bold h2">${recipes[i].title}</h3>
                  <p class="text-body-secondary">
                    ${recipes[i].description}
                  </p>
                </div>
                <div class="d-flex hover-bg-orange">
                  <div
                    class="d-flex justify-content-center align-items-center text-orange me-2"
                  >
                    <i class="fa-solid fa-bookmark"></i>
                  </div>
                  <div
                    class="d-flex justify-content-center align-items-center text-orange"
                  >
                    <i class="fa-solid fa-share-nodes"></i>
                  </div>
                </div>
              </div>
              <!-- ========== Start warning ========== -->
              <div
                class="p-3 mb-4 d-flex justify-content-start align-items-center warning border-danger"
              >
                <div class="me-2">
                  <i
                    class="fa-solid fa-triangle-exclamation fa-lg text-danger"
                  ></i>
                </div>
                <div class="warning-p ms-1">
                  <p class="one m-0 fw-semibold">Extended Preparation Time</p>
                  <p class="two m-0 text-danger">
                    This recipe requires more than 45 minutes to prepare. Plan
                    accordingly!
                  </p>
                </div>
              </div>
              <!-- ========== End warning ========== -->
            </div>
            <ul class="nav nav-tabs p-3 mb-4" id="myTab" role="tablist">
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 active border-0 bg-white"
                  id="home-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#home-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="home-tab-pane"
                  aria-selected="true"
                >
                  <p class="m-0"><i class="fa-solid fa-list-check me-1 me-md-2"></i>Ingredients</p>
                </button>
              </li>
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 border-0 bg-white"
                  id="profile-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#profile-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="profile-tab-pane"
                  aria-selected="false"
                >
                  <p class="m-0"><i class="fa-solid fa-book-open me-1 me-md-2"></i>Instructions</p>
                </button>
              </li>
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 border-0 bg-white"
                  id="contact1-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#contact1-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="contact2-tab-pane"
                  aria-selected="false"
                >
                  <p class="m-0"><i class="fa-solid fa-chart-pie me-1 me-md-2"></i>Nutrition</p>
                </button>
              </li>
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 border-0 bg-white"
                  id="contact2-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#contact2-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="contact2-tab-pane"
                  aria-selected="false"
                >
                  <p class="m-0"><i class="fa-solid fa-lightbulb me-1 me-md-2"></i>Chef's Tips</p>
                </button>
              </li>
            </ul>
            <div class="tab-content overflow-y-auto mb-2" id="myTabContent">
              <div
                class="tab-pane orange fade show active p-4 rounded-4"
                id="home-tab-pane"
                role="tabpanel"
                aria-labelledby="home-tab"
                tabindex="0"
              >
                <div class="text-myblack d-flex pb-2">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    1
                  </div>
                  ${recipes[i].ingredients[0]}
                </div>
                <div class="text-myblack d-flex pb-2 pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    2
                  </div>
                  ${recipes[i].ingredients[1]}
                </div>
                <div class="text-myblack d-flex pb-2 pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    3
                  </div>
                  ${recipes[i].ingredients[2]}
                </div>
                <div class="text-myblack d-flex pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    4
                  </div>
                  ${recipes[i].ingredients[3]}
                </div>
              </div>
              <div
                class="tab-pane fade two rounded-4"
                id="profile-tab-pane"
                role="tabpanel"
                aria-labelledby="profile-tab"
                tabindex="0"
              >
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    1
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[0]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    2
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[1]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    3
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[2]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    4
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[3]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3"
                  >
                    5
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[4]}
                  </p>
                </div>
              </div>
              <div
                class="tab-pane fade three rounded-4"
                id="contact1-tab-pane"
                role="tabpanel"
                aria-labelledby="contact1-tab"
                tabindex="0"
              >
                <div class="container-fluid">
                  <div class="row">
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 one"
                          >
                            <i class="fa-solid fa-fire"></i>
                          </div>
                          <span class="ms-1 fw-medium">Calories</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.calories} kcal</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 two"
                          >
                            <i class="fa-solid fa-dumbbell"></i>
                          </div>
                          <span class="ms-1 fw-medium">Protein</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.protein}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 three"
                          >
                            <i class="fa-solid fa-wheat-awn"></i>
                          </div>
                          <span class="ms-1 fw-medium">Carbohydrates</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.carbs}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 four"
                          >
                            <i class="fa-solid fa-droplet"></i>
                          </div>
                          <span class="ms-1 fw-medium">Fat</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.fat}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 five"
                          >
                            <i class="fa-solid fa-seedling"></i>
                          </div>
                          <span class="ms-1 fw-medium">Fiber</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.fiber}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 six"
                          >
                            <i class="fa-solid fa-cube"></i>
                          </div>
                          <span class="ms-1 fw-medium">Sodium</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.sodium}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="tab-pane fade four rounded-4"
                id="contact2-tab-pane"
                role="tabpanel"
                aria-labelledby="contact2-tab"
                tabindex="0"
              >
                <div class="p-3 mb-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Salt eggplant to
                  remove bitterness
                </div>
                <div class="p-3 mb-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Don't skip the
                  resting time - it helps set the layers
                </div>
                <div class="p-3 mb-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Use ground beef
                  if lamb is unavailable
                </div>
                <div class="p-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Make ahead and
                  reheat for easier serving
                </div>
              </div>
            </div>
            <div class="mt-4 pt-4 butt">
              <button onclick="change()" class="border-0 text-white fw-semibold">
                <i class="fa-solid fa-rotate me-2"></i>Try Another Recipe
              </button>
            </div>
          </div>
        </section>
      </div>`;
  } else {
    document.getElementById("demo").innerHTML = `<div class="container">
        <section class="rounded-5 overflow-hidden m-4 row">
          <div class="col-12 col-xl-5 p-0 position-relative h-100">
            <img
              src="${recipes[i].img}"
              class="w-100 h-100 object-fit-cover"
              alt="food img"
            />
            <div
              class="rating position-absolute py-2 px-3 rounded-pill bg-white"
            >
              <i class="fa-solid fa-star text-warning me-2"></i>
              <span class="fw-semibold me-2">${recipes[i].rating}</span>
              <span class="text-secondary">(${recipes[i].reviews} reviews)</span>
            </div>
            <div
              class="container-fluid p-4 bg-white rounded-4 img-bottom position-absolute"
            >
              <div class="row text-center">
                <div class="col-4">
                  <i class="fa-solid fa-clock text-orange fa-xl"></i>
                  <p class="text-secondary mb-0">Prep Time</p>
                  <p class="fw-bold mb-0">${recipes[i].prepTime} min</p>
                </div>
                <div class="col-4">
                  <i class="fa-solid fa-fire-burner text-danger fa-xl"></i>
                  <p class="text-secondary mb-0">Cook Time</p>
                  <p class="fw-bold mb-0">${recipes[i].cookTime} min</p>
                </div>
                <div class="col-4">
                  <i class="fa-solid fa-users text-primary fa-xl"></i>
                  <p class="text-secondary mb-0">Servings</p>
                  <p class="fw-bold mb-0">${recipes[i].servings} people</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-xl-7 p-4 bg-white p-3 p-xl-5 overflow-y-auto h">
            <div class="">
              <div class="d-flex justify-content-between align-items-center">
                <div class="">
                  <div class="spans">
                    <span class="one fw-semibold me-2">${recipes[i].level}</span>
                    <span class="two fw-semibold ms-1">${recipes[i].cuisine}</span>
                  </div>
                  <h3 class="fw-bold h2">${recipes[i].title}</h3>
                  <p class="text-body-secondary">
                    ${recipes[i].description}
                  </p>
                </div>
                <div class="d-flex hover-bg-orange">
                  <div
                    class="d-flex justify-content-center align-items-center text-orange me-2"
                  >
                    <i class="fa-solid fa-bookmark"></i>
                  </div>
                  <div
                    class="d-flex justify-content-center align-items-center text-orange"
                  >
                    <i class="fa-solid fa-share-nodes"></i>
                  </div>
                </div>
              </div>
            </div>
            <ul class="nav nav-tabs p-3 mb-4" id="myTab" role="tablist">
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 active border-0 bg-white"
                  id="home-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#home-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="home-tab-pane"
                  aria-selected="true"
                >
                  <p class="m-0"><i class="fa-solid fa-list-check me-1 me-md-2"></i>Ingredients</p>
                </button>
              </li>
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 border-0 bg-white"
                  id="profile-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#profile-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="profile-tab-pane"
                  aria-selected="false"
                >
                  <p class="m-0"><i class="fa-solid fa-book-open me-1 me-md-2"></i>Instructions</p>
                </button>
              </li>
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 border-0 bg-white"
                  id="contact1-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#contact1-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="contact2-tab-pane"
                  aria-selected="false"
                >
                  <p class="m-0"><i class="fa-solid fa-chart-pie me-1 me-md-2"></i>Nutrition</p>
                </button>
              </li>
              <li class="nav-item w-25" role="presentation">
                <button
                  class="nav-lin hover-black pb-2 border-0 bg-white"
                  id="contact2-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#contact2-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="contact2-tab-pane"
                  aria-selected="false"
                >
                  <p class="m-0"><i class="fa-solid fa-lightbulb me-1 me-md-2"></i>Chef's Tips</p>
                </button>
              </li>
            </ul>
            <div class="tab-content overflow-y-auto mb-2" id="myTabContent">
              <div
                class="tab-pane orange fade show active p-4 rounded-4"
                id="home-tab-pane"
                role="tabpanel"
                aria-labelledby="home-tab"
                tabindex="0"
              >
                <div class="text-myblack d-flex pb-2">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    1
                  </div>
                  ${recipes[i].ingredients[0]}
                </div>
                <div class="text-myblack d-flex pb-2 pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    2
                  </div>
                  ${recipes[i].ingredients[1]}
                </div>
                <div class="text-myblack d-flex pb-2 pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    3
                  </div>
                  ${recipes[i].ingredients[2]}
                </div>
                <div class="text-myblack d-flex pb-2 pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    4
                  </div>
                  ${recipes[i].ingredients[3]}
                </div>
                <div class="text-myblack d-flex pt-1">
                  <div
                    class="me-2 text-white fw-bold rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                  >
                    5
                  </div>
                  ${recipes[i].ingredients[4]}
                </div>
              </div>
              <div
                class="tab-pane fade two rounded-4"
                id="profile-tab-pane"
                role="tabpanel"
                aria-labelledby="profile-tab"
                tabindex="0"
              >
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    1
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[0]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    2
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[1]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    3
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[2]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3 mb-4"
                  >
                    4
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[3]}
                  </p>
                </div>
                <div class="d-flex justify-content-start align-items-center">
                  <div
                    class="text-white fw-bold d-flex justify-content-center align-items-center flex-shrink-0 me-3"
                  >
                    5
                  </div>
                  <p class="text-myblack">
                    ${recipes[i].instruction[4]}
                  </p>
                </div>
              </div>
              <div
                class="tab-pane fade three rounded-4"
                id="contact1-tab-pane"
                role="tabpanel"
                aria-labelledby="contact1-tab"
                tabindex="0"
              >
                <div class="container-fluid">
                  <div class="row">
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 one"
                          >
                            <i class="fa-solid fa-fire"></i>
                          </div>
                          <span class="ms-1 fw-medium">Calories</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.calories} kcal</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 two"
                          >
                            <i class="fa-solid fa-dumbbell"></i>
                          </div>
                          <span class="ms-1 fw-medium">Protein</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.protein}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 three"
                          >
                            <i class="fa-solid fa-wheat-awn"></i>
                          </div>
                          <span class="ms-1 fw-medium">Carbohydrates</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.carbs}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 four"
                          >
                            <i class="fa-solid fa-droplet"></i>
                          </div>
                          <span class="ms-1 fw-medium">Fat</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.fat}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 five"
                          >
                            <i class="fa-solid fa-seedling"></i>
                          </div>
                          <span class="ms-1 fw-medium">Fiber</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.fiber}</span>
                      </div>
                    </div>
                    <div class="col-12 col-md-6">
                      <div
                        class="d-flex justify-content-between align-items-center p-3"
                      >
                        <div
                          class="d-flex justify-content-start align-items-center"
                        >
                          <div
                            class="d-flex justify-content-center align-items-center me-2 six"
                          >
                            <i class="fa-solid fa-cube"></i>
                          </div>
                          <span class="ms-1 fw-medium">Sodium</span>
                        </div>
                        <span class="fw-bold">${recipes[i].nutrition.sodium}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="tab-pane fade four rounded-4"
                id="contact2-tab-pane"
                role="tabpanel"
                aria-labelledby="contact2-tab"
                tabindex="0"
              >
                <div class="p-3 mb-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Salt eggplant to
                  remove bitterness
                </div>
                <div class="p-3 mb-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Don't skip the
                  resting time - it helps set the layers
                </div>
                <div class="p-3 mb-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Use ground beef
                  if lamb is unavailable
                </div>
                <div class="p-3">
                  <i class="fa-solid fa-circle-check fa-lg"></i>Make ahead and
                  reheat for easier serving
                </div>
              </div>
            </div>
            <div class="mt-4 pt-4 butt">
              <button onclick="change()" class="border-0 text-white fw-semibold">
                <i class="fa-solid fa-rotate me-2"></i>Try Another Recipe
              </button>
            </div>
          </div>
        </section>
      </div>`;
  }
  console.log(i);
  
}
window.onload = function () {
  change();
};