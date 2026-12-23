
document.addEventListener("DOMContentLoaded", () => {
  const message = document.querySelector("#message");

  if (message && message.textContent.trim() === "") {
    message.textContent = "پیام قشنگت را اینجا بنویس...";
  }
});
