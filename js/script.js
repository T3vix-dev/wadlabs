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