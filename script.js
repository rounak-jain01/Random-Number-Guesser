let rannum = parseInt(Math.random() * 100 + 1)

const form = document.querySelector("form")
const res = document.querySelector(".res")

form.addEventListener("submit",(e) => {
    e.preventDefault()

    let inpbox = parseInt(document.querySelector("#inpbox").value)
    console.log(inpbox);

    if (rannum === inpbox){
        res.innerHTML = "Congratulation You Won"
    }
    else{
        res.innerHTML = `Wrong ${inpbox} Try Again`
        inpbox.innerHTML = ''
    }
})


