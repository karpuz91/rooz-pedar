// پیام کارت پستال را می‌توانی در فایل index.html و داخل تگ message تغییر بدهی.
document.addEventListener("DOMContentLoaded", () => {
  const message = document.querySelector("#message");

  // متن پیش‌فرض را انتخاب کن و پیام خودت را جایگزینش کن.
  if (message && message.textContent.trim() === "") {
    message.textContent = "پیام قشنگت را اینجا بنویس...";
  }
});
