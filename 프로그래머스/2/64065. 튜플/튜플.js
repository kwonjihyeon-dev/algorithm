function solution(s) {
    //  {{3},{3,2},{3,2,4},{3,2,4,1}}이 되며, 이는 {{4,2,3},{3},{2,3,4,1},{2,3}}과 같습니다. = {} 안에 있는 값은 순서가 달라도 같은 값이 될 수 있다 ?
    // 원소의 순서가 다르면 서로 다른 튜플이라고 했는데 왜 ?
    
    const exceptOpen = s.slice(2, s.length - 2)
    const str = exceptOpen.split('},{')
    const sets = str.map((item) => item.split(',').map(Number));
    
    sets.sort((a, b) => a.length - b.length)
    
    const result = new Set()
    
    let last = 0;
    sets.forEach((set) => {
        set.forEach((item)=> {
            if (!result.has(item)) {
              result.add(item)  
            } 
        })
    })
    
    return Array.from(result)
}