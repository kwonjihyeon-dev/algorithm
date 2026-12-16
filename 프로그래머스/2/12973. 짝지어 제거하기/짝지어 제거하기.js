function solution(s) {
    
    // 짝지어 제거해서 모두 제거 = 1, 아니면 0 반환
    // 같은 문자 짝을 제거해야함.
    // 스택에 쌓아서 비교
    
    const stack = [];
    for (const str of s.split('')) {
        if (stack[stack.length - 1] === str) {
            stack.pop()
        } else {
            stack.push(str)
        }
    }
    

    return stack.length ? 0 : 1
}