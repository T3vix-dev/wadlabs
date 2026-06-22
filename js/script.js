//let age =20;
//var course = "BBIT";
//const university = "Strathmore";
// redeclare
//let age =40;
//var course = "BBIT";
//const university = "Strathmoree";

//if (true){
  //  let time ="11:30";
//var day = "4th";
//const year = "2026";

//}

//console.log(day);
//console.log(year);



/**
 * 
 * @param {int} height 
 * @param {int} width 
 * @returns area
 */
function calculateArea(height, width){
     if(height ==  null){
        console.log("Height missing")
    }else if(width==null) {
        console.log("width missing")
    }else{
        let area= height * width
        return area
        
    }
    
    //console.log("function calculateArea")
    //alert("Function called/executed");
}

console.log(calculateArea(20,3))
console.log(calculateArea(20))
console.log(calculateArea())



//function expression
const add =function(number_1, number_2){
    return number_1 +  number_2
}

console.log(add(4,2))

//arrow functions
const multiply = (x,y) => x * y;
console.log(multiply(2,5));


/**Javascript Arrays(related) */
const scores = [45, 56, 67, 67, 78];
//Acessing array elements

//78
console.log(scores[4]);

//67
console.log(scores[2]);

//45
console.log(scores[0]);

//56
console.log(scores[1]);

let student_names = ["Omondi", "Wafula", "Kiprotich", "Nyambane", "Toipan"];

//Print out Kiprotich on console window
console.log(student_names[2]);

let governors = [
    [46,"Johnson Sakaja",],
    [1,"Abdullswamad Sherrif"],
    [21,"Irungu Kanga'ata"],



];

//The governor of county number 1 is Abdullswamad Sherrif
console.log("The governor of county number " , governors[1][0] + " is " , governors[1][1]);

//map(perform an operation oneach element of the array)
 let doubled = scores.map(x=>x*2); // multiply each score by 2
console.log(doubled);


//properties
//The class has j students (student_names)
console.log("The class has " + student_names.length + " students");

//kenya has b governors
console.log("Kenya has " + governors.length + " governors");

//for in loop
for(let index in scores){
    console.log(scores[index]);
}

//for of loop

for(let score of scores){
    console.log(score);
}

//for each loop
scores.forEach(function(score){
    console.log("score: " , score);
});

const student = {
    name: "Alice",
    age: 20,
    passed: true,
    grade: 'A',
    "admission number": 183380,       
    course: "BBIT",
    group: "2A",
    attendance: 20,
    addAttendance: function(){
        this.attendance = this.attendance + 1;
    }
};

//accessing object properties

//name
console.log("My name is " + student.name + " from " + student["admission number"] + " university.");

//a method in the student object
student.addAttendance(); // add 1 to attendance
console.log(student.attendance); // print the updated 

//array of objects
let bbit_2b_students = [
    {adm : 223251, name: "Blesing"},
    {adm : 192977, name: "Ryan"},
    {adm : 220024, name: "Ambrose"},
    {adm : 220941, name: "Neema"},
];

//Print out the names of all students in bbit_2b using a for each loop
bbit_2b_students.forEach(function(student){
    console.log(student.name);
});

//@TODO: show looping of objects
//getting keys of objects as an array
console.log(Object.keys(student));

//Object.keys(student).forEach(function(key){
  //  console.log(key + ": " + student[key]);
//});    

//getting values of objects as an array
console.log(Object.values(student));

//getting entries of objects as an array
console.log(Object.entries(student));

/* DOM - document object model (tree-like structure)
    - The DOM is a programming interface for HTML and XML documents. It represents the page so that programs can change the document structure, style, and content. The DOM represents the document as nodes and objects; that way, programming languages can interact with the page.
    - The Document Object Model (DOM) is a cross-platform and language-independent interface that treats an XML or HTML document as a tree structure wherein each node is an object representing a part of the document. */

    console.log(document);

    //elements on our page(variables)
    const heading = document.querySelector("#mainHeading");
    console.log(heading);


    const previewImage = document.querySelector("img");
    console.log(previewImage);

    const aboutSection = document.getElementById("about");
    console.log(aboutSection);

    const allSections = document.querySelectorAll("section");
    console.log(allSections);

    const allNavLinks = document.querySelectorAll("nav a");
    console.log(allNavLinks);

    let aboutParagraph = document.querySelector("#about p");
    //change the text of the about paragraph
    aboutParagraph.textContent = "This text was changed. ";
    aboutParagraph.style.color = "red";

    //setting/setter - updating page from js

    //via the DOM
    previewImage.setAttribute("title" , "New Title of Image");
    previewImage.setAttribute("alt" , "New Alternate text for the image");
    console.log(previewImage.alt);
    console.log(previewImage.title);

    //Event Handling  - Events(user events - click ,key events, scroll events, mouse events, form events, etc )

    //get element of interest - button with an id of changeTextBtn
    let changeTextBtn = document.querySelector("#changeTextBtn");
    let demoText = document.querySelector("#demoText");

    //we are handling the click event for the button with an id of changeTextBtn

    changeTextBtn.addEventListener("click", function(event){
        console.log("Someone clicked me!");
        demoText.textContent = "I have been changed when I was  clicked!";
        demoText.style.color = "blue";
        demoText.style.fontSize = "16px";
    });

    //use case 2

    let highlightSectionsBtn = document.querySelector("#highlightSectionsBtn");
    highlightSectionsBtn.addEventListener("click", function(event){
        document.querySelector("#about").classList.toggle("section-highlight"); 
        //highlight all the sections on the page
    document.querySelectorAll("section").forEach(function(section){
        section.classList.toggle("section-highlight");
      });

    });

    //get the textbox with id nameInput
    document.querySelector("#nameInput").addEventListener("input" ,function(event){
        document.querySelector("#nameOutput").textContent = 
        "Hello, " + document.querySelector("#nameInput").value + "!";

    });


    //use case 4 - character counter
let gtaCommentTextArea = document.querySelector("#commentInput");
let charCountParagraph = document.querySelector("#charCount");

gtaCommentTextArea.addEventListener("input",function(e){
    // code goes here a.k.a what will be executed when the event happens
    //console.log("typing...");
    let numberOfChars = gtaCommentTextArea.value.length;
    //console.log("number of Characters: ", numberOfChars);
    //update the Paragraph
    charCountParagraph.textContent = "Characters :" + numberOfChars;


    //prevent the user from typing over 12 characters
    if(numberOfChars >=12){
        //prevents the default behaviour of the event
        //e.preventDefault();
        gtaCommentTextArea.readOnly = true;
    }else{
        // updtae the paragraph
        charCountParagraph.textContent = "Characters :" + numberOfChars;    }
        // number of words
    });


    
    //use case 5 - keyboard EventSource
    let keyOutputParagraph = document.querySelector("#keyOutput");
    // the event listener
    // when you press a key anywher on the page
    // weve attached it to the entire page not just one element
    document.addEventListener("keydown",function(event){
        // uddating the paragraph
        keyOutputParagraph.textContent =" You Pressed : " +event.key;
    });
    // case 6a todo list , wish list adding
    let wishListInput = document.querySelector("#wishlistInput");
    let wishListButton = document.querySelector("#wishlistForm button");
    let wishListItems = document.querySelector("#wishlistItems");
    
    wishListButton.addEventListener("click", function(event){
        //prevent form from being submitted
        event.preventDefault();
        // read whatever is in wishlist INPUT
        let wishListInputValue = wishListInput.value;
        console.log(wishListInputValue);
        //update the list if the wishListInputValue != null
    if (wishListInputValue!= ""){
        //console.log(wishListInputValue);
        let li = document.createElement("li");
        let button = document.createElement("button");
        button.textContent = "Delete";
        li.textContent = wishListInputValue;
        li.appendChild(button);

        // we append the list to the ul
        wishListItems.appendChild(li);
        //finally we clear what the user typed in the input field
        wishListInput.value ="";
    }

    });