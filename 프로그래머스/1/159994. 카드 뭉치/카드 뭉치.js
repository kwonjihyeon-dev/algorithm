function solution(cards1, cards2, goal) {
    // 배열로 출력. 두 배열 비교
    // 투포인터 ?
    let left = 0
    let right = 0
    for(let i=0; i < goal.length; i++) {
        if (cards1[left] === goal[i]) {
            left += 1
        } else if (cards2[right] === goal[i]) {
            right += 1
        } else {
            return 'No'
        }
    }
    
    return 'Yes'
    
    // 입력 크기, 한 단계에서 찾아봐야 하는 것, 그 답을 담을 구조
}