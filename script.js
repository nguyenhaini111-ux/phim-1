console.log("Ready to runs");

// ==================================================
// 1. CHỨC NĂNG NÚT YÊU THÍCH (TRÁI TIM)
// ==================================================
var da_thich = false; // false = chưa thích, true = đã thích
var btn_like = document.getElementById("btn_like");
var like_text = document.getElementById("like_text");
var like_img = document.getElementById("like_img");

function click_like() {
    if (da_thich == false) {
        // Đổi sang hình trái tim đỏ và chữ "Đã Yêu thích"
        da_thich = true;
        like_img.src = "images-trangchitiet/icon/tim.png"; // Đổi tên ảnh khớp với máy bạn
        like_text.innerHTML = "Đã Yêu thích";
        like_text.style.color = "#ef4444";
    } else {
        // Bấm lại lần nữa thì quay về ban đầu
        da_thich = false;
        like_img.src = "images-trangchitiet/icon/1.png";
        like_text.innerHTML = "Yêu thích";
        like_text.style.color = "#ffffff";
    }
}

if (btn_like) {
    btn_like.addEventListener("click", click_like);
}

// ==================================================
// 2. CHỨC NĂNG NÚT THÊM VÀO (DẤU CỘNG -> DẤU TÍCH)
// ==================================================
var da_them = false; // false = chưa thêm, true = đã thêm
var btn_add = document.getElementById("btn_add");
var add_text = document.getElementById("add_text");
var add_img = document.getElementById("add_img");

function click_add() {
    if (da_them == false) {
        // Đổi sang hình dấu tích và chữ "Đã Thêm vào"
        da_them = true;
        add_img.src = "images-trangchitiet/icon/tick.png"; // Đổi tên ảnh khớp với máy bạn
        add_text.innerHTML = "Đã Thêm vào";
        add_text.style.color = "#22c55e";
    } else {
        // Bấm lại lần nữa thì quay về ban đầu
        da_them = false;
        add_img.src = "images-trangchitiet/icon/2.png";
        add_text.innerHTML = "Thêm vào";
        add_text.style.color = "#ffffff";
    }
}

if (btn_add) {
    btn_add.addEventListener("click", click_add);
}

// ==================================================
// 3. CHỨC NĂNG NÚT BÌNH LUẬN (CUỘN XUỐNG PHẦN BÌNH LUẬN)
// ==================================================
var btn_cmt = document.getElementById("btn_cmt");
var cmt_section = document.getElementById("cmt_section");

function di_den_binh_luan() {
    if (cmt_section) {
        cmt_section.scrollIntoView({ behavior: "smooth" });
    }
    var cmt_text = document.getElementById("cmt_text");
    if (cmt_text) {
        cmt_text.focus();
    }
}

if (btn_cmt) {
    btn_cmt.addEventListener("click", di_den_binh_luan);
}

// ==================================================
// 4. CHỨC NĂNG ĐÁNH GIÁ SAO
// ==================================================
var selected_star = 0;

function reset_stars() {
    var i = 1;
    while (i <= 5) {
        var s = document.getElementById("star" + i);
        if (s) {
            s.style.color = "";
            s.style.transform = "scale(1)";
        }
        i = i + 1;
    }
}

function hover_star(num) {
    reset_stars();
    var max_num = num;
    if (selected_star > max_num) {
        max_num = selected_star;
    }

    var i = 1;
    while (i <= max_num) {
        var s = document.getElementById("star" + i);
        if (s) {
            s.style.color = "#facc15";
        }
        i = i + 1;
    }

    var current = document.getElementById("star" + num);
    if (current) {
        current.style.transform = "scale(1.15)";
    }
}

function leave_stars() {
    reset_stars();
    var i = 1;
    while (i <= selected_star) {
        var s = document.getElementById("star" + i);
        if (s) {
            s.style.color = "#facc15";
        }
        i = i + 1;
    }
}

function click_star(num) {
    var thanks = document.getElementById("rate_thanks");

    if (selected_star == num) {
        selected_star = 0;
        reset_stars();
        if (thanks) {
            thanks.innerHTML = "";
        }
    } else {
        selected_star = num;
        hover_star(num);
        if (thanks) {
            thanks.innerHTML = "Cảm ơn bạn đã đánh giá";
        }
    }
}

var star1 = document.getElementById("star1");
var star2 = document.getElementById("star2");
var star3 = document.getElementById("star3");
var star4 = document.getElementById("star4");
var star5 = document.getElementById("star5");
var rating_star_box = document.querySelector(".rating-star");

if (star1) {
    star1.addEventListener("mouseenter", function () { hover_star(1); });
    star1.addEventListener("click", function () { click_star(1); });
}
if (star2) {
    star2.addEventListener("mouseenter", function () { hover_star(2); });
    star2.addEventListener("click", function () { click_star(2); });
}
if (star3) {
    star3.addEventListener("mouseenter", function () { hover_star(3); });
    star3.addEventListener("click", function () { click_star(3); });
}
if (star4) {
    star4.addEventListener("mouseenter", function () { hover_star(4); });
    star4.addEventListener("click", function () { click_star(4); });
}
if (star5) {
    star5.addEventListener("mouseenter", function () { hover_star(5); });
    star5.addEventListener("click", function () { click_star(5); });
}
if (rating_star_box) {
    rating_star_box.addEventListener("mouseleave", leave_stars);
}

// ==================================================
// 5. CHỨC NĂNG GỬI BÌNH LUẬN
// ==================================================
function escape_html(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function gui_binh_luan(event) {
    if (event) {
        event.preventDefault();
    }

    var cmt_text = document.getElementById("cmt_text");
    var cmt_name = document.getElementById("cmt_name");
    var cmt_list = document.getElementById("cmt_list");
    var cmt_empty = document.getElementById("cmt_empty");

    var noi_dung = cmt_text.value.trim();
    var ten_nguoi_gui = cmt_name.value.trim();

    if (noi_dung == "" || ten_nguoi_gui == "") {
        return;
    }

    var item = document.createElement("div");
    item.className = "cmt-item";
    item.innerHTML =
        "<div class='cmt-author'>" + escape_html(ten_nguoi_gui) + "</div>" +
        "<p class='cmt-content'>" + escape_html(noi_dung) + "</p>";

    cmt_list.insertBefore(item, cmt_list.firstChild);

    if (cmt_empty) {
        cmt_empty.style.display = "none";
    }

    cmt_text.value = "";
}

var cmt_form = document.querySelector(".cmt-form");
if (cmt_form) {
    cmt_form.addEventListener("submit", gui_binh_luan);
}



console.log("Video script ready");

// 1. Lấy các nút bấm và khung video bằng id
var btn_play = document.getElementById("btn_play");
var btn_trailer = document.getElementById("btn_trailer");

var btn_close_phim = document.getElementById("btn_close_phim");
var btn_close_trailer = document.getElementById("btn_close_trailer");

var video_phim_box = document.getElementById("video_phim_box");
var video_trailer_box = document.getElementById("video_trailer_box");

var video_phim = document.getElementById("video_phim");
var video_trailer = document.getElementById("video_trailer");

// 2. Hàm đóng tất cả video và tạm dừng phát
function dong_tat_ca_video() {
    if (video_phim_box) {
        video_phim_box.style.display = "none";
    }
    if (video_trailer_box) {
        video_trailer_box.style.display = "none";
    }
    if (video_phim) {
        video_phim.pause();
    }
    if (video_trailer) {
        video_trailer.pause();
    }
}

// 3. Hàm mở video phim khi bấm nút Xem ngay
function mo_video_phim() {
    dong_tat_ca_video(); // Ẩn trailer (nếu đang mở) trước khi mở phim
    if (video_phim_box) {
        video_phim_box.style.display = "block";
        video_phim_box.scrollIntoView({ behavior: "smooth" });
    }
}

// 4. Hàm mở video trailer khi bấm nút Trailer
function mo_video_trailer() {
    dong_tat_ca_video(); // Ẩn phim (nếu đang mở) trước khi mở trailer
    if (video_trailer_box) {
        video_trailer_box.style.display = "block";
        video_trailer_box.scrollIntoView({ behavior: "smooth" });
    }
}

// 5. Gắn sự kiện click cho các nút
if (btn_play) {
    btn_play.addEventListener("click", mo_video_phim);
}
if (btn_trailer) {
    btn_trailer.addEventListener("click", mo_video_trailer);
}
if (btn_close_phim) {
    btn_close_phim.addEventListener("click", dong_tat_ca_video);
}
if (btn_close_trailer) {
    btn_close_trailer.addEventListener("click", dong_tat_ca_video);
}