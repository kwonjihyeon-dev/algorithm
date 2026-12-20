function solution(order) {
    // 벨트 순서대로 내릴 수 있음 1 부터 내리는 거.
    // 택배 기사님이 알려준 순서에 맞게 내린 물건을 택배 상자로
    // 순서가 아닌 건 다른 배열에 보관. 뒤부터 뺄수있음 pop
    // 44분 시작 (지문 오해했음. 31분에 다시 읽고 이해해서 품)
    
    // 지금 실어야 하는 상자는 몇 번인가? order에서 구하기
    // 컨베이어에서 지금 나오는 상자는 몇 번인가? 컨베이어벨트 만들기
    // 보조 벨트 맨 위는 몇 번인가? // bojo.pop / bojo[bojo.length - 1]
    
    const bojo = []
    let index = 0

    for (let box = 1; box <= order.length; box++) {
        bojo.push(box);
        while (bojo.length > 0 && bojo[bojo.length - 1] === order[index]) {
            bojo.pop();
            index += 1;
        }
    }

    return index
}