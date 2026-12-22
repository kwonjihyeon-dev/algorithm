function solution(numbers) {
    // 자신보다 크고 가까운 수 = 뒷수
    const result = [];
    
    const indexes = [];
    
    numbers.forEach((number,i) => {
        while (numbers[indexes[indexes.length - 1]] < number) {
            const c = indexes.pop();
            result[c] = number
        }
        indexes.push(i);
    })
    
    // indexes.map((item) => )
    
    indexes.forEach((i) => result[i] = -1)
    
    // result.push(-1);
    return result
}