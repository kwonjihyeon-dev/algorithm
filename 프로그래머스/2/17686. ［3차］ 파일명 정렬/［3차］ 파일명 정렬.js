function solution(files) {
    var answer = [];
    
    // 문자로 이루어진 HEAD,
    // 1 ~ 최대 5자로 이루어진 숫자 NUMBER (0012, 12는 같음. 숫자로 변경해서 해볼까 ?)
    // MUZI01.zip과 muzi1.png 는 순서 그대로 보내야함.
    
    files.map((file) => {
        const items = file.split('');
        const HEAD = items.findIndex((str) => /^[0-9]+$/.test(str))
        const other = file.slice(HEAD).split('')
        let NUMBER = other.findIndex((str) => !/^\d+$/.test(str))
        if (NUMBER < 0) {
            NUMBER = other.length;
        } else if (NUMBER >= 5) {
            NUMBER = 5
        }
        answer.push({origin: file, HEAD: file.slice(0, HEAD), NUMBER: other.slice(0, NUMBER).join('')})
    })
    
    answer.sort((a, b) => {
        const A = a.HEAD.toLowerCase()
        const B = b.HEAD.toLowerCase()

        if (A === B) {  
            const numA = Number(a.NUMBER)
            const numB = Number(b.NUMBER)
            
            if (numA === numB) return 0
            
            return numA - numB
        }
        
        return A.localeCompare(B)
    })
    
    return answer.map((item) => item.origin)
}