//1) Verilmiş n - ədədinin 3-ə və 7-ə bölünüb-bölünməməsini tapan bir function yazin

// function checkDivisibility(n) {
//     if (n % 3 === 0 && n % 7 === 0) {
//         return `${n} is divisible by both 3 and 7.`;
//     } else {
//         return `${n} is not divisible by both 3 and 7.`;
//     }
// }
// console.log(checkDivisibility(21)); 
// console.log(checkDivisibility(10));
// console.log(checkDivisibility(42));
// console.log(checkDivisibility(9));

//2) Functiona musbet bir eded gelir, hemin funksiya gelen ededin faktorialini hesablayib geri qaytarmalidir.
// function factorial(num) {
//     if (num < 0) return "Factorial is not defined for negative numbers.";
//     if (num === 0 || num === 1) return 1;
//     let result = 1;
//     for (let i = 2; i <= num; i++) {
//         result *= i;
//     }
//     return result;
// }
// console.log(factorial(5));
// console.log(factorial(0));
// console.log(factorial(7));
// console.log(factorial(-3));


//3) Her hansisa number elementleri olan arayin icindeki cut ededlerin kvadratlarinin cemini hesablayan bir function yazin.
// function sumOfSquaresOfEvens(arr) {
//     let sum = 0;    
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             sum += arr[i] * arr[i];
//         }       
//     }
//     return sum;
// }
// console.log(sumOfSquaresOfEvens([1, 2, 3, 4, 5])); 
// console.log(sumOfSquaresOfEvens([10, 15, 20, 25])); 
// console.log(sumOfSquaresOfEvens([0, -2, -4, 3])); 
// console.log(sumOfSquaresOfEvens([7, 9, 11]));

//4) Funtiona-a  mail ve password gelir. Mail beraberdirse emil@code.edu.az -a ve password beraberdirse 12345 -e, ekranda "Girish olundu" yazilsin, eks halda "Mail ve yaxud password sehvdir" yazilsin. 
// function login(email, password) {
//     const validEmail = "emil@code.edu.az";
//     const validPassword = "12345";
//     if (email === validEmail && password === validPassword) {
//         return "Girish olundu";
//     } else {
//         return "Mail ve yaxud password sehvdir";
//     }   
// }
// console.log(login("emil@code.edu.az", "12345")); 
// console.log(login("alsu@gmail.com", "12345"));

//5) Functiona ededlerden ibaret array gelir, function hemin arraydaki tek ededlerin cemini qaytarmalidir.
// function sumOfOdds(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 !== 0) {
//             sum += arr[i];
//         }
//     }
//     return sum;
// }
// console.log(sumOfOdds([1, 2, 3, 4, 5])); 
// console.log(sumOfOdds([10, 15, 20, 25])); 
// console.log(sumOfOdds([0, -1, -3, 4])); 
// console.log(sumOfOdds([2, 4, 6]));

//6) Functiona ededlerden ibaret array gelir, function hemin arraydaki cut ededlerin sayini qaytarmalidir.
// function countEvens(arr) {
//     let count = 0;      
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countEvens([1, 2, 3, 4, 5]));

// console.log(countEvens([10, 15, 20, 25]));

// console.log(countEvens([0, -1, -2, 3]));

