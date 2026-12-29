<p><sub><a href="https://github.com/yooongZa">← 프로필</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; 실험 02 &nbsp; · &nbsp; IMgest &nbsp; · &nbsp; 2026.12.26</sub></p>

<h1>촬영 정보와 주변 영상에 따른 지역명·폴더 일치율 변화</h1>

<ul>
  <li>폴더명이나 태그에 기준 지역명이 들어간 비율 <strong>26.9% → 72.1%</strong></li>
  <li>기준 일정과 폴더 구성이 정확히 일치한 비율 <strong>74.8% → 72.4%</strong></li>
  <li>지역명을 새로 맞힌 175편 중 13편은 기본 조건에서만 폴더 구성이 일치</li>
</ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/metadata-dark.svg"><img src="../figures/metadata.svg" width="364" alt="촬영 정보와 같은 일정의 영상을 함께 참고했을 때 지역명 포함률은 26.9%에서 72.1%로, 폴더 구성 일치율은 74.8%에서 72.4%로 바뀌었습니다."></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="../figures/changes-dark.svg"><img src="../figures/changes.svg" width="364" alt="지역명은 기존 104편에 더해 175편에서 새로 일치했습니다. 폴더 구성은 38편에서 새로 일치했고 50편에서 새로 불일치했습니다."></picture></p>

<p align="center"><sub>그림 1. &nbsp; 두 조건의 일치율과 같은 영상에서 판정이 바뀐 건수</sub></p>

<h2>같은 영상 500편에 제공한 정보</h2>

<ul>
  <li>Wikimedia Commons 공개 영상 500편을 하루 5편씩 묶어 가상 촬영 일정 100일 구성</li>
  <li>두 조건에서 같은 모델에 이미지 1,586장을 같은 순서로 입력</li>
  <li>두 번째 조건에서 촬영 시각·해상도·위치·주소와 같은 날 찍은 다른 영상의 정보를 함께 제공</li>
</ul>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">항목</th><th scope="col" nowrap="nowrap">기본</th><th scope="col" nowrap="nowrap">정보 추가</th><th scope="col" nowrap="nowrap">변화</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">지역명</th><td align="right" nowrap="nowrap">104/387</td><td align="right" nowrap="nowrap">279/387</td><td align="right">+45.2%p</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">폴더 구성</th><td align="right" nowrap="nowrap">374/500</td><td align="right" nowrap="nowrap">362/500</td><td align="right">−2.4%p</td></tr>
  </tbody>
</table>

<ul>
  <li>지역명 포함률 &nbsp; 지역을 확인할 수 있는 영상 387편 중 폴더명이나 태그에 기준 지역명 또는 별칭이 들어간 비율</li>
  <li>폴더 구성 일치율 &nbsp; 영상 500편 중 같은 폴더에 담긴 영상 목록이 기준과 정확히 일치한 비율</li>
</ul>

<h2>지역명을 맞히고도 잘못 묶은 영상</h2>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/region-folder-dark.svg"><img src="../figures/region-folder.svg" width="556" alt="지역명을 새로 맞힌 175편 중 폴더 구성은 126편에서 계속 일치했고 16편에서 새로 일치했습니다. 13편은 새로 틀렸고 20편은 두 조건 모두 틀렸습니다."></picture></p>

<ul>
  <li>교량 공사 영상에서 지역명은 정확하게 표기했지만 다른 일정의 전차 선로 공사 영상까지 한 폴더에 포함</li>
  <li>전체 500편에서 기존 분류 오류 38편을 바로잡았고, 새 오류가 50편 발생해 최종 일치 건수는 12편 감소</li>
</ul>

<details>
<summary>지역명 판정에 따른 폴더 분류 변화 500편</summary>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">지역명</th><th scope="col" nowrap="nowrap">유지</th><th scope="col" nowrap="nowrap">개선</th><th scope="col" nowrap="nowrap">악화</th><th scope="col" nowrap="nowrap">계속 오답</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">일치 유지</th><td align="right" nowrap="nowrap">75</td><td align="right" nowrap="nowrap">5</td><td align="right" nowrap="nowrap">9</td><td align="right" nowrap="nowrap">15</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">새로 일치</th><td align="right" nowrap="nowrap">126</td><td align="right" nowrap="nowrap">16</td><td align="right" nowrap="nowrap">13</td><td align="right" nowrap="nowrap">20</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">계속 오답</th><td align="right" nowrap="nowrap">57</td><td align="right" nowrap="nowrap">9</td><td align="right" nowrap="nowrap">14</td><td align="right" nowrap="nowrap">28</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">평가 제외</th><td align="right" nowrap="nowrap">66</td><td align="right" nowrap="nowrap">8</td><td align="right" nowrap="nowrap">14</td><td align="right" nowrap="nowrap">25</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">전체</th><td align="right" nowrap="nowrap">324</td><td align="right" nowrap="nowrap">38</td><td align="right" nowrap="nowrap">50</td><td align="right" nowrap="nowrap">88</td></tr>
  </tbody>
</table>

<ul>
  <li>행은 지역명, 열은 폴더 구성의 판정 변화. 유지는 두 조건 모두 맞힌 영상 수</li>
  <li>기존에 지역명을 맞힌 104편은 모두 일치 유지. 두 조건 모두 지역명을 놓친 영상은 108편</li>
</ul>

</details>

<h2>판정 기준과 해석 범위</h2>

<ul>
  <li>지역명과 폴더 구성은 각각 단어와 파일 목록을 대조해 판정. 내용과 오류를 별도로 평가할 때는 조건을 가리고 채점</li>
  <li>같은 지역에서 찍은 영상도 서로 다른 일정에 속할 수 있어 두 지표를 구분</li>
  <li>촬영 정보와 주변 영상을 동시에 추가했으므로 GPS 정보만의 효과는 분리하기 어려움</li>
</ul>

<p><sub>데이터 (CSV) &nbsp; <a href="../figures/imgest-metadata.csv">항목별 일치율</a> &nbsp; · &nbsp; <a href="../figures/imgest-cross-tab.csv">지역명과 폴더 구성 교차표</a></sub></p>

<hr>

<p align="center"><a href="imgest-rounds.md">← IMgest 8차 실험</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="qwen-pruning.md">Qwen3 프루닝 →</a></p>
