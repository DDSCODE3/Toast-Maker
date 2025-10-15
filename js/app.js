const toastBox = document.querySelector(".toast");
const toastIcon = document.querySelector(".toast-icon");
const progress = document.querySelector(".proccess");
const toastMessage = document.querySelector(".toast-message");
const buttons = document.querySelectorAll(".button");

buttons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    const btnType = event.target.dataset.type;
    switch (btnType) {
      case "success":
        toastBox.style.display = "block";
        toastBox.classList.add("sucscess");
        toastMessage.innerHTML = "عملیات با موفقیت انجام شد";
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
        break;
      case "warning":
        toastBox.style.display = "block";
        toastBox.classList.add("warning");
        toastMessage.innerHTML = "آیا میخواهید اطلاعات را پاک کنید؟";
        toastIcon.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
        break;
      case "info":
        toastBox.style.display = "block";
        toastBox.classList.add("warning");
        toastMessage.innerHTML = "شما تعداد 3 پیان خوانده نشده دارید";
        toastIcon.innerHTML = `<i class="fa-solid fa-info"></i>`;
        break;
      //  ! برای دکمه خطر
      default:
        toastBox.style.display = "block";
        toastBox.classList.add("warning");
        toastMessage.innerHTML = "شما کل دیتابیس شرکت را پاک کردید 😑";
        toastIcon.innerHTML = `<i class="fa-solid fa-skull-crossbones"></i>`;
        break;
    }
    let progressStatus = 0;
    const progressInterval = setInterval(function () {
      progressStatus++;
      progress.style.width = `${progressStatus}% `;

      if (progressStatus > 100) {
        progress.style.width = `1%`;
        clearInterval(progressInterval);
        toastBox.style.display = "none";
      }
    }, 25);
  });
});
