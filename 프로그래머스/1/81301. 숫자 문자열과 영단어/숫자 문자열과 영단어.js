function solution(s) {
    const TRANSLATE = {'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine':9 }
                const store = ['zero', 'one','two','three','four','five', 'six', 'seven', 'eight', 'nine'];
    
    let answer = s

    store.forEach((item) => answer = answer.replaceAll(item, TRANSLATE[item]))
    
    return Number(answer)
}
