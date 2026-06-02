let header_button = document.querySelector(".mobile-icon");
header_button.addEventListener("click", function(){
    let header = document.querySelector("header");
    if (header.classList.contains("open")){
        close_popup();
    }
    else {
        header.classList.add("open");
        header_button.querySelector("img").src="close_menu.png";
    }
})

function close_popup() {
    document.querySelector("header").classList.remove("open")
    header_button.querySelector("img").src = "open_menu.png"
}

document.querySelector(".show-add-photo").addEventListener("click", function(){
    document.querySelector(".add-new-photo").classList.add("open");
});
document.querySelector(".cancel").addEventListener("click", function(){
    document.querySelector(".add-new-photo").classList.remove("open");
    document.querySelector(".new-photo-src").value="";
    document.querySelector(".new-photo-text").value="";
});

document.querySelector(".add").addEventListener("click", function(){
    let src = document.querySelector(".new-photo-src").value;
    let text = document.querySelector(".new-photo-text").value;
    if (src) {
        let new_photo_div = document.createElement("div");
        let new_img = document.createElement("img");
        new_img.src = src;
        new_photo_div.append(new_img);
        let new_p = document.createElement("p");
        new_p.innerText = text;
        new_p.innerText = text? text: "А надо было писать текст";
        new_photo_div.append(new_p);
        document.querySelector(".grid").prepend(new_photo_div);
        document.querySelector(".add-new-photo").classList.remove("open");
        document.querySelector(".new-photo-src").value="";
        document.querySelector(".new-photo-text").value="";
        new_photo_div.classList.add("photo");
        new_photo_div.addEventListener("click", open_photo, false);
    }
    else{
        if(!src){
            document.querySelector(".new-photo-src").classList.add("error");
        }
    }
});

function open_photo(){
    let src = this.querySelector("img").src;
    popup_photo = document.querySelector(".popup_photo");
    popup_photo.querySelector("img").src = src;
    popup_photo.classList.add("open");
}
let photos = document.querySelectorAll(".photo");
for (let photo of photos){
    photo.addEventListener("click", open_photo, false);
}
document.querySelector(".popup_photo").addEventListener("click", function(){
    this.classList.remove("open");
});