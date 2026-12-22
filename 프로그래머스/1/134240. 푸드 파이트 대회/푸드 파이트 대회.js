function solution(food) {
    // 제일왼쪽 -> 오른쪽
    // 오른쪽 -> 왼쪽
    // 중앙에 물 - 먼저 먹는 사람 승자
    
    // 칼로리가 적은 순으로
    // 물은 0
    // 음식 배치 문자열 리턴
    
    // 0번쨰 - 무조건 물
    // 짝수개만큼만 배치 가능
    
    // 43:11
    const [water, ...foods] = food;
    const menus = [];
    
    foods.forEach((item, index) => {
        const count = item / 2;
        for (let i=0; i < Math.floor(count); i++) {
                menus.push(index + 1)
            }
    })
    
    const other = [...menus];
    other.sort((a, b) => b - a)
    // console.log(menus, other, `${menus.join('')}${water}${other.join('')}`)
    
    return `${menus.join('')}0${other.join('')}`
}