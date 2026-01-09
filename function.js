// real world problems
// 1)
function calculater(price ,quantity){
    return price*quantity
}
let result = calculater(500,2)
console.log(result)

// 2)
function login(email, password){
    if(email && password){
        return "Login successfull";
    }else{
        return "enter details";
    }
}
console.log(login("Rk@gmail.com","12345"));

// Arrow functions (React & API)
//  Used in React & APIs
const isEligibleToVote = (age) =>{
     return age >= 18 
    }
console.log(isEligibleToVote(30))