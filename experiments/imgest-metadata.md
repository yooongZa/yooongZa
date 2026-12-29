<p><sub><a href="../README.md">← 포트폴리오</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; IMgest &nbsp; / &nbsp; Metadata-Aware Grouping &nbsp; / &nbsp; 2026. 12. 26.</sub></p>

<h1>촬영 정보와 주변 영상에 따른 지역명 포함률과 폴더 일치율</h1>

<ul class="report-list"><li>촬영 정보와 주변 영상을 함께 제공한 뒤 지역명 포함률 26.9% → 72.1% (45.2%p 상승)</li><li>폴더 구성 일치율 74.8% → 72.4% (2.4%p 하락)</li><li>교량 공사 영상에 정확한 지역명을 붙였지만 별개 일정인 전차 선로 공사 영상까지 같은 폴더로 분류</li></ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/metadata-dark.svg"><img src="../figures/metadata.svg" width="364" alt="촬영 정보와 같은 일정의 영상을 함께 참고했을 때 지역명 포함률은 26.9%에서 72.1%로, 폴더 구성 일치율은 74.8%에서 72.4%로 바뀌었습니다."></picture><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/changes-dark.svg"><img src="../figures/changes.svg" width="364" alt="지역명은 175편에서 새로 일치했고 누락은 없었습니다. 폴더 구성은 38편에서 새로 맞았고 50편에서 틀렸습니다."></picture></p>

<h3>같은 영상에 제공한 정보의 차이</h3>

<ul class="report-list"><li>Wikimedia Commons 공개 영상 500편을 하루 5편씩 가상의 100일로 구성</li><li>두 조건에서 같은 모델에 이미지 1,586장을 같은 순서로 입력</li><li>두 번째 조건에 촬영 시각·해상도·위치·주소를 추가하고 같은 일정의 다른 영상도 제공</li><li>평가 시 두 조건의 결과를 섞고 어느 조건인지 가린 채 채점</li></ul>

<table><thead><tr><th scope="col">평가 항목</th><th scope="col">기본</th><th scope="col">정보 추가</th><th scope="col">변화</th></tr></thead><tbody><tr><th scope="row">지역명 포함</th><td>104 / 387</td><td>279 / 387</td><td>+45.2%p</td></tr><tr><th scope="row">폴더 구성 일치</th><td>374 / 500</td><td>362 / 500</td><td>−2.4%p</td></tr></tbody></table>

<h3>Region Hit Rate · 지역명 포함률</h3>

<ul class="report-list"><li>지역을 확인할 수 있는 387편 중 폴더명이나 태그에 기준 지역명이 포함된 비율</li><li>기본 조건에서 맞힌 104편을 모두 유지하고 175편을 추가로 맞혀 총 279편 일치</li></ul>

<h3>Folder Match Rate · 폴더 구성 일치율</h3>

<ul class="report-list"><li>영상 500편 중 같은 폴더로 묶인 영상 목록이 기준과 일치한 비율</li><li>기존 오분류 38편을 바로잡았지만 50편에서 새로 오류 발생</li><li>촬영 정보와 주변 영상을 함께 추가해 위치 정보만의 효과는 분리 불가</li></ul>

<h3>실험 데이터</h3>

<p><a href="../figures/imgest-metadata.csv">분류 결과 (CSV)</a></p>

<hr>

<p><a href="imgest-rounds.md">← 이전 실험</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="qwen-pruning.md">다음 실험 →</a></p>
