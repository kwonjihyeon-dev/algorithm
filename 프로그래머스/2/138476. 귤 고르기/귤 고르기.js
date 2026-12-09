function solution(k, tangerine) {
    // 팔고싶은 귤 갯수 k
    // 서로 다른 종류의 수가 최소여야함. = 한 종류의 수가 많아야함.
    
    // const box = Array(tangerine.length).fill(0)
    // 종류 index에 값 넣어볼까 ?
    // 이 방법은 1,2, 10000 일때 10000개의 배열이 생김.
    const box = new Map()
    
    tangerine.forEach((orange) => {
        if (!box.has(orange)) box.set(orange, 0)
        let count = box.get(orange);
        box.set(orange, ++count)
    })
    
    const result = [];
    
    Array.from(box).forEach(([kinds, count]) => {
        result.push(count)
    })
    
    result.sort((a, b) => b - a)
    
    let idx = 0;
    let count = 0
    for(let i = 0; i < result.length; i++) {
        count += result[i]
        if (count >= k) {
            return idx = i + 1;
        }
    }
}