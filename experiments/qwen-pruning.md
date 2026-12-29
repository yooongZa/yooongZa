<p><sub><a href="../README.md">← 포트폴리오</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; Qwen3-32B &nbsp; / &nbsp; Depth and Width Pruning &nbsp; / &nbsp; 2026. 11. 18.</sub></p>

<h1>층별 중요도와 간격을 고려한 구조적 프루닝</h1>

<ul class="report-list"><li>Qwen3-32B의 층 수를 64개에서 32개로 줄이고 내부 차원도 축소</li><li>매개변수 32.76B → 6.97B (78.7% 감소)</li><li>중요도순으로 선택할 때 28개 층이 연속으로 빠진 구간을 확인하고, 두 번째 모델에서는 연속 제거를 최대 5개 층으로 제한</li></ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/qwen-dark.svg"><img src="../figures/qwen.svg" width="364" alt="Qwen3-32B의 매개변수 수는 32.76B에서 6.97B로 줄었습니다. 층 수와 내부 차원을 함께 줄인 값입니다."></picture><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/gaps-dark.svg"><img src="../figures/gaps.svg" width="364" alt="중요도순으로 고르면 28개 층을 연속으로 제거했습니다. 최대 간격은 두 번째 방식에서 5개로 제한했습니다."></picture></p>

<h3>층별 중요도 계산</h3>

<ul class="report-list"><li>보정용 데이터 1,124개를 입력해 각 층의 입력과 출력을 비교</li><li>1에서 토큰별 코사인 유사도의 평균을 뺀 값이 클수록 높은 중요도 부여</li><li>두 번째 모델은 연속 제거 제한에 따라 중요도 하위 10개 층 중 하나도 유지</li></ul>

<table><thead><tr><th scope="col">선택 방식</th><th scope="col">유지한 층</th><th scope="col">최장 연속 제거</th><th scope="col">매개변수</th></tr></thead><tbody><tr><th scope="row">중요도순</th><td>32개</td><td>28개</td><td>6.97B</td></tr><tr><th scope="row">간격 제한</th><td>32개</td><td>5개</td><td>6.97B</td></tr></tbody></table>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/layers-dark.svg"><img src="../figures/layers.svg" width="680" alt="64개 층 중 각 방식에서 남긴 32개 층의 위치입니다. 중요도순은 10~37번째 층이 빠지고, 간격 제한은 그 안에서 14, 20, 26, 28, 34번째 층을 남깁니다."></picture></p>

<h3>서로 다른 다섯 개 층</h3>

<ul class="report-list"><li>두 모델이 공통으로 유지한 층 27개</li><li>중요도순으로 남긴 첫 번째 모델은 10~37번째 층을 모두 제거</li><li>간격을 제한한 두 번째 모델은 이 구간에서 14·20·26·28·34번째 층 유지</li></ul>

<h3>모델 크기와 검증 범위</h3>

<ul class="report-list"><li>BF16으로 저장한 두 모델의 매개변수는 각각 6,973,500,416개</li><li>두 모델 모두 출력에 무한대나 NaN이 없는 것을 확인</li><li>답변 품질과 추론 속도는 별도 평가 필요</li></ul>

<h3>실험 데이터</h3>

<p><a href="../figures/qwen-pruning.csv">층 선택 (CSV)</a></p>

<hr>

<p><a href="imgest-metadata.md">← 이전 실험</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="formula-tracing.md">다음 실험 →</a></p>
