function solution(strings, n) {
    
    strings.sort((A, B) => {
        const arrayA = A.split('');
        const arrayB = B.split('');
        const a = arrayA[n];
        const b = arrayB[n]
        
        if (a === b) {
              return A.localeCompare(B)
        }
        
        return a.localeCompare(b)
    })
    
    return strings
}