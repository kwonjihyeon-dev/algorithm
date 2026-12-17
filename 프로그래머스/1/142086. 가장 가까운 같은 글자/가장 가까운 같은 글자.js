function solution(s) {
    // 자신과 가장 가까운 단어가 어디있나.
    // 처음 나온 단어 - -1
    // Map 에 처음 나온 단어 인덱스랑 같이 넣어두고 -1 처리.
    // 나온 단어가 큐에 있으면 해당 인덱스가 내꺼랑 비교해서 언제인지. 그리고 내 인덱스로 값 갱신
    
    const order = new Map();
    const result = [];
    
    for (let i=0; i < s.length; i++) {
        const word = s[i]
        if (order.has(word)) {
            const index = order.get(word, i);
            result.push(i - index)
        } else {
            result.push(-1)
        }
        order.set(word, i);
    }
    
    return result
}