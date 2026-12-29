<p><sub><a href="https://github.com/yooongZa">← 프로필</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; 실험 05 &nbsp; · &nbsp; IMgest &nbsp; · &nbsp; 2026.09.29 · 12.12</sub></p>

<h1>프레임 추출 방식에 따른 준비 시간과 시점 오차</h1>

<ul>
  <li>목표 시점에 가까운 키프레임을 쓰면 이미지 105장의 준비 시간은 평균 <strong>12.31 → 5.17초</strong>로 58.0% 단축</li>
  <li>영상에서 뽑은 102장 중 101장은 목표보다 앞선 장면. 시간 차이의 중앙값 <strong>0.304초</strong></li>
  <li>9.56초 길이의 영상에서 0.58초 차이로 서 있는 모습과 기어가는 모습이 다르게 포착됨</li>
</ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/video-dark.svg"><img src="../figures/video.svg" width="364" alt="이미지 105장 준비 시간은 목표 시점에서 12.31초, 인접 키프레임에서 5.17초로 58.0% 줄었습니다."></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="../figures/offset-distribution-dark.svg"><img src="../figures/offset-distribution.svg" width="364" alt="목표 시점과 시간 차이가 0.1초 미만인 프레임은 14장입니다. 0.1초 간격으로 18장, 19장, 17장, 20장, 14장이 이어집니다. 총 102장 중 14장은 0.5초 이상 앞선 장면입니다."></picture></p>

<p align="center"><sub>그림 1. &nbsp; 사진 3장을 포함한 준비 시간과 영상에서 뽑은 102장의 시점 차이</sub></p>

<h2>9월 &nbsp; 같은 영상에서 추출 방식만 바꾼 결과</h2>

<ul>
  <li>영상 35편과 사진 3장으로 같은 iMac에서 이미지 105장을 준비. AI 호출 시간은 제외</li>
  <li>두 방식 모두 두 번씩 측정. 1회에는 목표 시점부터, 2회에는 인접 키프레임부터 추출</li>
</ul>

<table>
  <thead><tr><th scope="col">프레임 선택</th><th scope="col" nowrap="nowrap">1회</th><th scope="col" nowrap="nowrap">2회</th><th scope="col" nowrap="nowrap">평균</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">목표 시점</th><td align="right" nowrap="nowrap">12.62초</td><td align="right" nowrap="nowrap">12.00초</td><td align="right" nowrap="nowrap">12.31초</td></tr>
    <tr><th scope="row" align="left">인접 키프레임</th><td align="right" nowrap="nowrap">5.21초</td><td align="right" nowrap="nowrap">5.13초</td><td align="right" nowrap="nowrap">5.17초</td></tr>
  </tbody>
</table>

<ul>
  <li>두 번 모두 키프레임 102장의 추출 시점이 같아 시간 차이는 한 번만 집계</li>
  <li>목표 시점과 같은 프레임은 1장. 0.5초 이상 앞선 장면은 14장, 최대 차이는 0.587초</li>
</ul>

<h2>0.58초 차이로 바뀐 동작</h2>

<table>
  <thead><tr><th scope="col">프레임 선택</th><th scope="col" nowrap="nowrap">추출 시점</th><th scope="col">화면에 잡힌 동작</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left">인접 키프레임</th><td nowrap="nowrap">4.20초</td><td>서 있는 모습</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">목표 시점</th><td nowrap="nowrap">4.78초</td><td>기어가는 모습</td></tr>
  </tbody>
</table>

<ul>
  <li>시간 측정에 사용한 영상 35편 중 9.56초짜리 영상 한 편에서 두 장면을 대조</li>
  <li>짧은 동작이 달라진 사례 한 건으로, 102장 전체의 동작 인식 오류율은 미측정</li>
</ul>

<h2>12월 &nbsp; 입력 이미지 수에 따른 장면 설명 점수</h2>

<ul>
  <li>별도 표본 96개에서 긴 변을 768px로 고정하고, 추출할 이미지 수와 위치를 바꿔 비교</li>
  <li>인물·행동·장면 특징에 관한 설명 285개를 <a href="imgest-rounds.md">IMgest 2차 실험</a>과 같은 기준으로 AI가 채점</li>
</ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/scores-dark.svg"><img src="../figures/scores.svg" width="364" alt="파일 96개에서 입력 이미지가 324장, 466장, 508장, 694장일 때 장면 설명 평균 점수는 각각 86.09점, 85.80점, 85.55점, 85.21점입니다."></picture></p>

<p align="center"><sub>그림 2. &nbsp; 9월 속도 실험과 별도로 측정한 입력 이미지 수별 장면 설명 점수</sub></p>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">항목</th><th scope="col" nowrap="nowrap">324장</th><th scope="col" nowrap="nowrap">694장</th><th scope="col">상승 / 하락 / 동일</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">인물</th><td align="right" nowrap="nowrap">95.61</td><td align="right" nowrap="nowrap">96.26</td><td align="right" nowrap="nowrap">14 / 14 / 68</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">행동</th><td align="right" nowrap="nowrap">84.72</td><td align="right" nowrap="nowrap">81.57</td><td align="right" nowrap="nowrap">34 / 51 / 11</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">장면 특징</th><td align="right" nowrap="nowrap">77.67</td><td align="right" nowrap="nowrap">77.55</td><td align="right" nowrap="nowrap">36 / 40 / 17</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">전체</th><td align="right" nowrap="nowrap">86.09</td><td align="right" nowrap="nowrap">85.21</td><td align="right" nowrap="nowrap">84 / 105 / 96</td></tr>
  </tbody>
</table>

<ul>
  <li>이미지를 324장에서 694장으로 늘리자 인물 점수는 올랐지만, 행동 설명 96개 중 51개에서 점수가 하락</li>
  <li>추출 위치도 함께 바뀌었고 조건별 실행은 한 번에 그쳐 이미지 수만의 영향은 분리하기 어려움</li>
</ul>

<details>
<summary>기본 이미지 324장 대비 항목별 변화 건수</summary>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">이미지 수</th><th scope="col" nowrap="nowrap">평균 점수</th><th scope="col">상승 / 하락 / 동일</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">324장</th><td align="right" nowrap="nowrap">86.09</td><td align="right">—</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">466장</th><td align="right" nowrap="nowrap">85.80</td><td align="right" nowrap="nowrap">85 / 91 / 109</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">508장</th><td align="right" nowrap="nowrap">85.55</td><td align="right" nowrap="nowrap">80 / 107 / 98</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">694장</th><td align="right" nowrap="nowrap">85.21</td><td align="right" nowrap="nowrap">84 / 105 / 96</td></tr>
  </tbody>
</table>

</details>

<p><sub>데이터 (CSV) &nbsp; <a href="../figures/frame-sampling.csv">준비 시간</a> &nbsp; · &nbsp; <a href="../figures/frame-offsets.csv">시점 차이 102건</a> &nbsp; · &nbsp; <a href="../figures/frame-scores.csv">이미지 수별 점수</a> &nbsp; · &nbsp; <a href="../figures/scene-roles.csv">설명 항목별 점수</a></sub></p>

<hr>

<p align="center"><a href="formula-tracing.md">← 엑셀 수식 추적</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="imgest-rounds.md">IMgest 8차 실험 →</a></p>
