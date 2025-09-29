let container = document.createElement("div");
document.body.appendChild(container);


container.style.textAlign = "center";


function elemnets() {



    let card = document.createElement("div");
    let name = document.createElement("h2");
    let age = document.createElement("p");
    let img = document.createElement("img");


    //content

    let nameContent = document.createTextNode("Name");
    let ageContent = document.createTextNode("age");
    img.src = "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";

    name.appendChild(nameContent);
    age.appendChild(ageContent);
    card.appendChild(name);
    card.appendChild(age);
    card.appendChild(img);
    container.appendChild(card);


}

elemnets();