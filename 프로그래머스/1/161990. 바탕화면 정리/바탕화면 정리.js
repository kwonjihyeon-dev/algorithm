function solution(wallpaper) {
    // 바탕화면 격자에 빈칸 . 채워짐 #
    // 점 S(lux, luy)에서 점 E(rdx, rdy)로 드래그를 할 때, "드래그 한 거리"는 |rdx - lux| + |rdy - luy|로 정의
    
    // 제일작은 행열 구하기
    let lux = Infinity;
    let luy = Infinity;
    let rdx = -1;
    let rdy = -1;
    
    wallpaper.forEach((paper, i) => {
        const position = paper.indexOf('#')
        if (position > -1) {
            if (i < lux) lux = i;
            if (position < luy) luy = position;
            if (i > rdx) rdx = i;
            if (paper.lastIndexOf('#') > rdy) rdy = paper.lastIndexOf('#');
        }
    })
    
    return [lux,luy, rdx + 1,rdy + 1]
}