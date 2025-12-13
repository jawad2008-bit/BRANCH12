let img = document.querySelectorAll(".jo")

function ChangeImages(){
    const newImages = ["img2.avif"];

    img.forEach((images,index)=>{
        images.src = newImages[index]
    })
}

ChangeImages()