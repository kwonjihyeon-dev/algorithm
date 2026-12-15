function solution(name, yearning, photo) {
    // 입력 크기, 한 단계에서 찾아봐야 하는 것(질문), 그 질문에 답하는 구조
    // 입력 크기 100
    // 사진 배열마다 해당하는 사람의 그리움의 합.
    // 이름과 그리움을 Map에 저장하고, photos 반복문 돌려서 Map에서 그리움 값 찾아서 reduce로 더하기
    
    // 42분 40초
    const store = new Map();
    
    for(let i = 0; i < name.length; i++) {
        store.set(name[i], yearning[i])
    }
    
    const result = []
    photo.forEach((photos) => {
        const total = photos.reduce((acc, cur) => ((store.get(cur) || 0) + acc), 0)
        result.push(total)
    })
    
    return result
}