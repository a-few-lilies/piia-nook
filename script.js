const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const buttons = document.querySelectorAll(".img-btn");

const menuMap = {
  gallery: {
    title: "두쫀쿠",
    text: "처음으로 만든 두쫀쿠 도트버전!"
  },
  shop: {
    title: "크림치즈연어도넛",
    text: "엎드려있는게 기여어 쿠쿠"
  },
  game: {
    title: "녹차*팥*도넛",
    text: "우라구는 팥을 시.러.해"
  }
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.key;
    const data = menuMap[key];

    if (!data) return;

    resultTitle.textContent = data.title;
    resultText.textContent = data.text;

    buttons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
  });
});