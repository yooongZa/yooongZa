<p><sub><a href="https://github.com/yooongZa">← 프로필</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; 실험 01 &nbsp; · &nbsp; IMgest · 1~8차 &nbsp; · &nbsp; 2026.12</sub></p>

<h1>장면 설명 점수와 촬영 일정 일치율의 변화</h1>

<ul>
  <li>1~4차 &nbsp; 장면 설명 285개의 평균 점수 <strong>85.77 → 86.78점</strong></li>
  <li>5~8차 &nbsp; 촬영 일정과 파일 구성이 정확히 일치한 비율 <strong>66.7% → 75.0%</strong></li>
  <li>8차에서 공원과 박물관 촬영분을 한 번의 나들이로 묶어 네 언어에서 같은 오류를 수정</li>
</ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/scene-dark.svg"><img src="../figures/scene.svg" width="364" alt="장면 설명 점수는 100점 만점에 1차 85.77점, 2차 86.09점, 3차와 4차 86.78점입니다."></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="../figures/schedule-dark.svg"><img src="../figures/schedule.svg" width="364" alt="36건 중 5차와 6차는 각 24건(66.7%), 7차는 23건(63.9%), 8차는 27건(75.0%)의 파일 구성이 기준 일정과 일치했습니다."></picture></p>

<p align="center"><sub>그림 1. &nbsp; 1~4차는 장면 설명의 품질, 5~8차는 파일 분류의 정확도</sub></p>

<h2>1~4차 &nbsp; 장면 설명 지침과 해상도</h2>

<ul>
  <li>사진·영상 96개에서 인물 96개, 행동 96개, 장면 특징 93개를 같은 기준으로 평가</li>
  <li>AI가 기준 설명과 비교해 의미 일치도 80점, 표현의 자연스러움 20점으로 채점</li>
</ul>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">차수</th><th scope="col" nowrap="nowrap">변경 사항</th><th scope="col" nowrap="nowrap">점수</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">1차</th><td>설명 지침 수정 (수정 전 83.74점)</td><td align="right" nowrap="nowrap">85.77</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">2차</th><td>한국어 지침 보완, 이미지 324장 사용</td><td align="right" nowrap="nowrap">86.09</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">3차</th><td>이미지의 긴 변을 768px에서 1,024px로 확대</td><td align="right" nowrap="nowrap">86.78</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">4차</th><td>긴 변을 1,024px로 유지하고 입력 한도 축소</td><td align="right" nowrap="nowrap">86.78</td></tr>
  </tbody>
</table>

<ul>
  <li>2차 → 3차 &nbsp; 음수대를 알아본 설명은 20 → 94점, 그림책을 놓친 설명은 100 → 55점</li>
  <li>해상도를 높인 뒤 100개 항목의 점수가 올랐고 88개는 하락, 97개는 동일</li>
  <li>4차에서 입력 한도를 줄여도 285개 항목의 점수가 모두 3차와 동일</li>
</ul>

<details>
<summary>인물·행동·장면 특징별 점수와 변화 건수</summary>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">항목</th><th scope="col" nowrap="nowrap">1차</th><th scope="col" nowrap="nowrap">4차</th><th scope="col">상승 / 하락 / 동일</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">인물</th><td align="right" nowrap="nowrap">94.99</td><td align="right" nowrap="nowrap">96.42</td><td align="right" nowrap="nowrap">28 / 8 / 60</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">행동</th><td align="right" nowrap="nowrap">82.68</td><td align="right" nowrap="nowrap">84.81</td><td align="right" nowrap="nowrap">44 / 39 / 13</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">장면 특징</th><td align="right" nowrap="nowrap">79.44</td><td align="right" nowrap="nowrap">78.86</td><td align="right" nowrap="nowrap">40 / 43 / 10</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">전체</th><td align="right" nowrap="nowrap">85.77</td><td align="right" nowrap="nowrap">86.78</td><td align="right" nowrap="nowrap">112 / 90 / 83</td></tr>
  </tbody>
</table>

<ul>
  <li>장면 특징은 93개 중 43개에서 점수가 떨어져 세 항목 중 유일하게 평균 하락</li>
  <li>2차의 이미지 수별 비교는 <a href="frame-sampling.md">프레임 추출 실험</a>에 수록</li>
</ul>

</details>

<h2>5~8차 &nbsp; 네 언어로 분류한 촬영 일정 9개</h2>

<ul>
  <li>같은 일정 9개를 한국어·영어·일본어·중국어 간체로 각각 분류해 36건 평가</li>
  <li>기준 일정의 파일을 빠짐없이 담고 다른 일정의 파일을 섞지 않은 경우에만 일치로 판정</li>
  <li>8차에 종합 점수 배점이 달라져 차수 간 비교에는 파일 구성 일치율을 사용</li>
</ul>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">차수</th><th scope="col" nowrap="nowrap">변경 사항</th><th scope="col">일치율 (건수)</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">5차</th><td>분류 지침 수정</td><td align="right">66.7% (24/36)</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">6차</th><td>추론 강도 상향</td><td align="right">66.7% (24/36)</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">7차</th><td>앞뒤 파일 정보 제외</td><td align="right">63.9% (23/36)</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">8차</th><td>추가 장면으로 재검토</td><td align="right">75.0% (27/36)</td></tr>
  </tbody>
</table>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/schedule-matrix-dark.svg"><img src="../figures/schedule-matrix.svg" width="540" alt="5차와 6차 결과는 같습니다. 7차부터 일정 C의 한국어 분류가 틀렸고, 8차에 일정 H가 네 언어에서 모두 맞았습니다. 일정 A와 G는 끝까지 틀렸습니다."></picture></p>

<p align="center"><sub>그림 2. &nbsp; 행은 일정, 열은 언어. +와 −는 5차 이후 판정이 달라진 항목</sub></p>

<ul>
  <li>일정 H &nbsp; 7차에서 둘로 나눈 공원·박물관 나들이를 8차에 네 언어 모두에서 하나로 분류</li>
  <li>일정 C &nbsp; 7차에서 새로 틀린 한국어 분류는 8차에도 오답</li>
  <li>일정 A·G &nbsp; 5~8차 모두 네 언어에서 분류 실패</li>
  <li>네 언어 모두에서 맞힌 일정은 5차와 8차 각각 6개로 동일. 5차에 맞힌 C에서 오답이 생기고, 8차에 H를 복구</li>
</ul>

<h2>8차 &nbsp; 재검토 강도에 따른 점수와 소요 시간</h2>

<ul>
  <li>7차 초안을 8차 기준으로 다시 채점한 뒤, 같은 이미지 52장을 추가하고 추론 강도만 바꿔 비교</li>
  <li>파일 구성의 완전 일치와 부분 일치에 각각 4점, 폴더명과 장소명에 각각 1점 배정</li>
</ul>

<p align="center"><picture><source media="(max-width: 570px) and (prefers-color-scheme: dark)" srcset="../figures/review-compact-dark.svg"><source media="(max-width: 570px)" srcset="../figures/review-compact.svg"><source media="(prefers-color-scheme: dark)" srcset="../figures/review-dark.svg"><img src="../figures/review.svg" width="548" alt="분류 점수는 10점 만점에 7차 초안 7.30점, 같은 초안을 8차에서 중간 강도로 재검토하면 7.42점, 높은 강도로 재검토하면 7.83점입니다."></picture></p>

<p align="center"><sub>그림 3. &nbsp; 같은 초안을 재검토한 뒤 10점 만점으로 환산한 분류 점수</sub></p>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">강도</th><th scope="col" nowrap="nowrap">일정</th><th scope="col" nowrap="nowrap">폴더명</th><th scope="col" nowrap="nowrap">장소명</th><th scope="col" nowrap="nowrap">누적 시간</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">초안</th><td align="right" nowrap="nowrap">23</td><td align="right" nowrap="nowrap">16</td><td align="right" nowrap="nowrap">71</td><td align="right">—</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">중간</th><td align="right" nowrap="nowrap">24</td><td align="right" nowrap="nowrap">16</td><td align="right" nowrap="nowrap">71</td><td align="right" nowrap="nowrap">234.57초</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">높음</th><td align="right" nowrap="nowrap">27</td><td align="right" nowrap="nowrap">17</td><td align="right" nowrap="nowrap">71</td><td align="right" nowrap="nowrap">411.16초</td></tr>
  </tbody>
</table>

<ul>
  <li>높은 강도에서 초안보다 일정 4건과 폴더명 1건을 더 맞혔고, 기존에 맞힌 일정은 모두 유지</li>
  <li>일정과 폴더명은 각 36건을 평가. 장소명은 세 조건 모두 108건 중 71건 일치</li>
  <li>누적 시간은 강도별로 유효한 호출 15회의 시간을 더한 값으로, 전체 작업에 걸린 시간과 차이가 있음</li>
  <li>차수별 대표 조건에서 처음 실행한 결과를 비교했으며, 평가 대상은 같은 일정 9개로 한정</li>
</ul>

<p><sub>데이터 (CSV) &nbsp; <a href="../figures/imgest-rounds.csv">1~8차 결과</a> &nbsp; · &nbsp; <a href="../figures/scene-roles.csv">설명 항목</a> &nbsp; · &nbsp; <a href="../figures/imgest-schedules.csv">일정·언어</a> &nbsp; · &nbsp; <a href="../figures/imgest-review.csv">재검토 점수</a> &nbsp; · &nbsp; <a href="../figures/imgest-review-cost.csv">호출 시간</a></sub></p>

<hr>

<p align="center"><a href="frame-sampling.md">← 프레임 추출</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="imgest-metadata.md">촬영 정보와 분류 →</a></p>
