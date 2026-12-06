function solution(priorities, location) {
    // priorities 에 있는 요소들이 몇번째로 나갔는 지는 알아야함. = priorities 길이는 변함이 없음.
    // priorities 에 있는 요소들의 순서는 변경될 수 있음. = Map으로 관리.
    // priorities[location] 값이 나간 순서를 알아야함
    
    const store = priorities.map((item, idx) => ({ priority: item, index: idx}));
    const queue = new Map();

    
    let index = 0
    while(store.length) {
        const out = store.shift();
        const isMaxInStore = store.some((item) => item.priority > out.priority)
        
        if (isMaxInStore) {
            store.push(out)
        } else {
            queue.set(index, out)
            index++;
        }
    }

    
   return Array.from(queue).findIndex(([idx, item]) => item.index === location) + 1
    
}