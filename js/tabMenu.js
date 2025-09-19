const tabButtons = document.querySelectorAll(".tab-button li");
// console.log(tabButtons);
const tabContents = document.querySelectorAll(".tab-button > ul > li");
// console.log(tabContents);

tabButtons.forEach((tabButton, index) => {
  tabButton.addEventListener("click", () => {
    e.prevenDefault(); // a 태그 기본동작 방지
    // console.log(`${index}탭버튼 클릭!`);
    tabButtons.forEach((item) => {
      item.classList.remove("active");
    });
    tabButtons.forEach(() => {
      item.classList.remove("active");
    });

    tabButton.classList.add("active");
    tabContents[index].classList.add("active");
  });
});
