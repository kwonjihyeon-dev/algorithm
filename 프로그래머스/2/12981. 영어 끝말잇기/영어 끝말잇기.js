function solution(n, words) {
    // 입력 크기, 한 단계에서 찾아봐야 하는 것(질문), 그 질문에 답하는 구조
    // 입력 크기 - 10이하
    // Map에 키를 n으로 두고 words 반복문 돌면서 단어 추가.
    // n만큼 한번 돌았으면 차례 + 1
    // 단어 추가할 때 이미 있으면 해당 키를 return

    // 38분
    const store = new Set()
    let turn = 0;
    for(let index = 0; index < words.length; index++) {
        const word = words[index];
        const next = index + 1;
        if ((next % n) === 1) {
            turn += 1
        }
        
        // console.log(store, store.has(word))
        const prevWord = words[index - 1];
        const wrongWord = index > 0 ? prevWord[prevWord.length - 1] !== word[0] : false

        if (wrongWord || store.has(word)) {
            const idx = index >= n ? (index % n) : index
            return [idx + 1, turn];
        } else {
            store.add(word)
        }
    }

    return [0, 0];
}