const settingPara = document.querySelector("#setting-p");
const mainWindow = document.querySelector(".all")
const settingWindow = document.querySelector(".setting")
const colors = document.querySelectorAll(".color")
const body = document.querySelector(".all")
const head1 = document.querySelector("h1");
const head5 = document.querySelectorAll("h5");


settingPara.addEventListener("click", () => {
    mainWindow.classList.add("hide")
    settingWindow.classList.remove("hide")
})

head1.addEventListener("click" , () => {
     mainWindow.classList.remove("hide")
    settingWindow.classList.add("hide")
})

colors.forEach((color) => {
    color.addEventListener("click", () => {
        let final = color.getAttribute("id");
        body.style.backgroundColor = final.toString();
        settingWindow.style.backgroundColor = final.toString();
        body.classList.remove("hacker");
        body.classList.remove("lake");
        body.classList.remove("mountain");
        body.classList.remove("chawal");
        body.classList.remove("galaxy");
        body.classList.remove("shop");
        body.classList.remove("bmw");
        settingWindow.classList.remove("hacker");
        settingWindow.classList.remove("lake");
        settingWindow.classList.remove("mountain");
        settingWindow.classList.remove("chawal");
        settingWindow.classList.remove("galaxy");
        settingWindow.classList.remove("shop");
        settingWindow.classList.remove("bmw");
        if (final === "red" ||
            final === "black" ||
            final === "darkblue" ||
            final === "bluevoilet" ||
            final === "darkgreen" ||
            final === "purple"
        ) {
            head5[0].style.color = "white"
            head5[1].style.color = "white"
            head1.style.color = "white"
        } else {
            head5[0].style.color = "black"
            head5[1].style.color = "black"
            head1.style.color = "black"
        }
    })
})

const images = document.querySelectorAll(".img");

images.forEach(image => {
    image.addEventListener("click", () => {
        let final = image.getAttribute("id");
        body.classList.remove("hacker");
        body.classList.remove("lake");
        body.classList.remove("mountain");
        body.classList.remove("chawal");
        body.classList.remove("galaxy");
        body.classList.remove("shop");
        body.classList.remove("bmw");
        body.classList.add(final);
        settingWindow.classList.remove("hacker");
        settingWindow.classList.remove("lake");
        settingWindow.classList.remove("mountain");
        settingWindow.classList.remove("chawal");
        settingWindow.classList.remove("galaxy");
        settingWindow.classList.remove("shop");
        settingWindow.classList.remove("bmw");
        settingWindow.classList.add(final);
    })

})
