for (let i = 1; i <= 6; i++) {
  document.querySelector(`#item_${i}`).addEventListener("click", function () {
    document.querySelector(`#item_${i}`).classList.toggle("input_transparent");
    document
      .querySelector(`.item_${i}_label`)
      .classList.toggle("todolist_completeditem");
  });
}
