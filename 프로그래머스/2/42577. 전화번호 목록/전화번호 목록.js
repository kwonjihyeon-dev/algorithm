// function solution(phone_book) {
//     var answer = true;
    
//     phone_book.sort();
//     for (let i=0; i < phone_book.length; i++) {
//         if (i + 1 === phone_book.length) {
//             return true;
//         }
        
//         const str = phone_book[i+1];
//         if (str.startsWith(phone_book[i])) {
//             return false;
//         }
//         continue;
//     }
    
//     return answer;
// }

function solution(phone_book) {
    var answer = true;
    
    const store = new Map();
    
    phone_book.sort();
    
    // console.log(phone_book)
    
    for(let i = 0; i < phone_book.length - 1; i++) {
        const word = phone_book[i + 1];
        if (word.startsWith(phone_book[i])) {
            return false;
        } else {
            continue;
        }
    }
    
    return answer;
}