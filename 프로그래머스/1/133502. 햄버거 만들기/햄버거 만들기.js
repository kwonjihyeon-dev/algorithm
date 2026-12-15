function solution(ingredient) {
    const burgers = [];
    let order = 0;
    let count = 0;
    
    function isCorret (arr) {
        let result = false;
        for(let i = 0; i < arr.length; i++) {
            switch(i) {
                case 1:
                    if (arr[i] !== 2) return result = false;
                    result = true;
                    break;
                case 2:
                    if (arr[i] !== 3) return result = false;
                    result = true;
                    break;
                default:
                    if (arr[i] !== 1) return result = false;
                    result = true;
                    break;
            }
        }

        return result;
    }
            
    
    ingredient.forEach((item) => {
        burgers.push(item);
        if (burgers.length >= 4) {
            const list = burgers.splice(-4);
            if (isCorret(list)) {
                count++
            } else {
               list.forEach((item) => burgers.push(item))
            }
        }
    })

    return count
}