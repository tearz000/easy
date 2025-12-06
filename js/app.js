const burger = document.querySelector(".burger-menu");
const burgerMenu = document.querySelector(".of");

// Получили кнопку открытия модалки
const btnProfile = document.getElementById("profile");

// Получили саму модалку (для авторизации/регистрации)
const modalAuth = document.getElementById("modalAuth");

// Получаем кнопку закрытия модалки
const closeBtnAuth = document.getElementById("closeBtnAuth");


// Модалка продукта
const modalProduct = document.getElementById("modalProduct")
const productBtnClose = document.getElementById("productBtnClose")
// Получаем все кнопки
const btnsBuy = document.querySelectorAll(".btn-buy")
console.log(btnsBuy)

const modalName = modalProduct.querySelector("h3")
const modalPrice = modalProduct.querySelector(".price")
const modalWeight = modalProduct.querySelector("h4")

btnsBuy.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const name = card.querySelector(".card-name").textContent
    const price = card.querySelector(".coast").textContent
    const weight = card.querySelector(".weight").textContent

    modalName.textContent = name;
    modalPrice.textContent = price;
    modalWeight.textContent = weight;

    modalProduct.classList.add("modalOpen")
  })
})

productBtnClose.addEventListener("click", () => {
  modalProduct.classList.remove("modalOpen")
})




closeBtnAuth.addEventListener("click", () => {
  modalAuth.classList.remove("modalOpen");
});

btnProfile.addEventListener("click", () => {
  modalAuth.classList.add("modalOpen");
});

burger.addEventListener("click", function (e) {
  burgerMenu.classList.toggle("of");
  burgerMenu.classList.toggle("burger-navigation-on");
  burger.classList.toggle("on");
});


