function solution(clothes) {
    // yellow_hat 입는다. green_turban 입는다. (둘 다) 안 입는다.
    // n + 1
    
    // 각 종류가 몇 갠지 알고, 곱하고 거기서 - 1
    
    const clothset = new Map();
    
    for (let i = 0; i < clothes.length; i++ ){
        const [cloth, kinds] = clothes[i];
        let count = clothset.get(kinds) || 0;
        clothset.set(kinds, ++count);
    }
    
    // clothset
    
    const total = Array.from(clothset).reduce((acc,cur) => {
        const [kinds, count] = cur;
        return (count + 1) * acc
    }, 1)
    
    return total - 1
}