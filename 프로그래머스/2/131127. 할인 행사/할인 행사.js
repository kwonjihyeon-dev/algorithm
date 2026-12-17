function solution(want, number, discount) {
    // 원하는 제품이 할인하는 날 가입
    // 제품에 해당하는 할인품목이 있으면 가입. 가능한 총 일수를 리턴
    
    // 1 - 10에서 내가 원하는 품목이 있는 지 확인.
    // 38분 30초
    let possible = 0;
    // every ?
            //     const buyItems = new Map();
            // want.forEach((item, index) => {
            //     const count = number[index];
            //     buyItems.set(item, count)
            // })
    
    for (let i = 0; i < discount.length - 9; i++) {
        const discounts = discount.slice(i, i + 10);
        const filtered = discounts.filter((item) => !want.includes(item))
        const items = new Map();
        
        discounts.forEach((item) => {
            let count = items.get(item) || 0;
            count += 1;
            items.set(item, count)
        })
        
        if (filtered.length) {
            // 내가 사고싶은 품목과 다른 제품이 할인한다
            continue;
        } else {
            // 품목과 갯수가 일치하지않을 수도있잖아.
            // 원소 길이 = 갯수가 12라면 그냥 모두 세볼까.
            const pass = []
            for (let j = 0; j < want.length; j++) {
                const target = number[j];
                // 이거 못 줄이나.
                if (target !== items.get(want[j])) {
                   pass.push(false)
                } else {
                    pass.push(true)
                }
            }
            if (pass.every((item) => item)) possible++;
        }
        
    }
    
    return possible
}