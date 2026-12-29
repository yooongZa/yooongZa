<p><sub><a href="https://github.com/yooongZa">← 프로필</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; 실험 03 &nbsp; · &nbsp; Qwen3-32B &nbsp; · &nbsp; 2026.11.18</sub></p>

<h1>Qwen3-32B의 층 선택 방식에 따른 연속 제거 구간 변화</h1>

<ul>
  <li>64개 층을 32개로 줄이고 내부 차원을 5,120에서 3,072로 축소해 매개변수 <strong>32.76B → 6.97B</strong></li>
  <li>중요도 상위 32개 층을 남기면 원본의 10~37층이 한꺼번에 빠짐</li>
  <li>같은 크기의 두 번째 모델에서 연속으로 제거하는 층을 <strong>최대 5개</strong>로 제한</li>
</ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/qwen-dark.svg"><img src="../figures/qwen.svg" width="364" alt="Qwen3-32B의 매개변수 수는 32.76B에서 6.97B로 줄었습니다. 층 수와 내부 차원을 함께 줄인 값입니다."></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="../figures/gaps-dark.svg"><img src="../figures/gaps.svg" width="364" alt="중요도순으로 고르면 28개 층을 연속으로 제거했습니다. 최대 간격은 두 번째 방식에서 5개로 제한했습니다."></picture></p>

<p align="center"><sub>그림 1. &nbsp; 원본과 축소 모델의 매개변수 수, 두 선택 방식에서 연속으로 제거한 최대 층 수</sub></p>

<h2>같은 크기의 모델에 남긴 서로 다른 층</h2>

<p align="center"><picture><source media="(max-width: 570px) and (prefers-color-scheme: dark)" srcset="../figures/layers-compact-dark.svg"><source media="(max-width: 570px)" srcset="../figures/layers-compact.svg"><source media="(prefers-color-scheme: dark)" srcset="../figures/layers-dark.svg"><img src="../figures/layers.svg" width="680" alt="64개 층 중 각 방식에서 남긴 32개 층의 위치입니다. 중요도순은 10~37번째 층이 빠지고, 간격 제한은 그 안에서 14, 20, 26, 28, 34번째 층을 남깁니다."></picture></p>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">방식</th><th scope="col" nowrap="nowrap">공통</th><th scope="col">각 모델에만 남긴 층</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">중요도순</th><td>27개</td><td>38·40·42·43·46층</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">간격 제한</th><td>27개</td><td>14·20·26·28·34층</td></tr>
  </tbody>
</table>

<ul>
  <li>중요도순 &nbsp; 64개 층에서 중요도가 가장 높은 32개 층을 선택</li>
  <li>간격 제한 &nbsp; 연속 제거 구간은 최대 5개 층으로 제한하고, 중요도 하위 10개 중 정확히 1개를 유지</li>
  <li>동적 계획법으로 두 제약을 만족하면서 중요도 합이 가장 큰 32개 층을 선택</li>
</ul>

<p align="center"><picture><source media="(max-width: 570px) and (prefers-color-scheme: dark)" srcset="../figures/layer-rank-compact-dark.svg"><source media="(max-width: 570px)" srcset="../figures/layer-rank-compact.svg"><source media="(prefers-color-scheme: dark)" srcset="../figures/layer-rank-dark.svg"><img src="../figures/layer-rank.svg" width="670" alt="두 모델이 공통으로 27개 층을 유지했습니다. 간격 제한으로 추가한 층의 중요도 순위는 33, 41, 47, 54, 62위입니다. 62위인 20층은 하위 10개 층 중 유일하게 남았습니다."></picture></p>

<p align="center"><sub>그림 2. &nbsp; 숫자는 간격 제한으로 새로 남긴 층의 원본 번호. 세로축은 중요도 순위</sub></p>

<ul>
  <li>간격 제한으로 남긴 14·20·26·28·34층의 중요도는 각각 54·62·47·41·33위</li>
  <li>20층은 중요도 62위로, 하위 10개 층 가운데 유일하게 유지</li>
</ul>

<h2>층별 중요도 계산</h2>

<ul>
  <li>보정용 입력 1,124개에서 각 층을 통과하기 전후의 토큰 벡터를 비교</li>
  <li>입력 하나당 토큰별 코사인 유사도의 평균을 구한 뒤 1에서 빼고, 입력 1,124개의 결과를 같은 비중으로 평균</li>
  <li>값이 클수록 해당 층에서 표현이 많이 달라진다고 보고 중요도를 높게 부여</li>
</ul>

<details>
<summary>입력 데이터와 실행 환경</summary>

<ul>
  <li>기존 입력 1,024개와 공개 평가 문항 100개를 합쳐 총 998,487토큰을 사용</li>
  <li>공개 문항 100개는 층을 고르는 데 사용했으므로 독립적인 성능 평가에 재사용하기 어려움</li>
  <li>Google Colab G4 · NVIDIA RTX PRO 6000 Blackwell Server Edition · BF16</li>
  <li>배치 크기 1 · 입력당 최대 2,048토큰 · 패딩 없음 · 시드 42</li>
  <li>축소 모델의 은닉 차원 3,072 · 피드포워드 중간 차원 14,336</li>
</ul>

</details>

<h2>구조 검증 결과와 평가 범위</h2>

<ul>
  <li>두 모델 모두 BF16으로 저장한 매개변수 6,973,500,416개. 공통 텐서 300개는 비트 단위까지 일치</li>
  <li>모델마다 한국어 입력 한 건으로 마지막 위치의 출력값 151,936개에 무한대와 NaN이 없음을 확인</li>
  <li>답변 품질과 추론 속도는 측정하지 않아 두 방식의 성능 우열은 미정</li>
</ul>

<p><sub>데이터 (CSV) &nbsp; <a href="../figures/qwen-pruning.csv">모델별 구조</a> &nbsp; · &nbsp; <a href="../figures/qwen-importance.csv">64개 층의 중요도와 선택 결과</a></sub></p>

<hr>

<p align="center"><a href="imgest-metadata.md">← 촬영 정보와 분류</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="formula-tracing.md">엑셀 수식 추적 →</a></p>
