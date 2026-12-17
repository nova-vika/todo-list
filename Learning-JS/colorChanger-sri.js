let heading = document.getElementById("heading");

const colorpicker = [
    {
        id: "button-red",
        style: {
            color: "red",
            background: "black",
            "font-style": "italic" 
        }
    },
    {
        id: "button-yellow",
        style: {
            color: "yellow",
            background: "pink",
            "font-style": "normal"
        }
    },
    {
        id: "button-blue",
        style: {
            color: "blue",
            background: "green"
        }
    },
]

colorpicker.map(cp => {
    document.getElementById(cp.id).addEventListener("click", function() {
        for(let key in cp.style){
            heading.style[key] = cp.style[key]
        }
    })
})