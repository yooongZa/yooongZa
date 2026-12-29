<p><sub><a href="../README.md">← 포트폴리오</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; IMgest · Rounds 1–8 &nbsp; / &nbsp; Improving Accuracy in AI Video Analysis and Classification &nbsp; / &nbsp; 2026. 12.</sub></p>

<h1>장면 설명 점수와 촬영 일정 일치율의 변화</h1>

<ul class="report-list"><li>1~4차 장면 설명 점수 85.77 → 86.78점 (100점 만점)</li><li>7차 초안과 8차 재검토 결과를 같은 기준으로 채점한 분류 점수 7.30 → 7.83점 (10점 만점)</li><li>7차에서 따로 묶은 공원과 박물관 촬영분을 8차에서 한 번의 나들이로 분류</li></ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/scene-dark.svg"><img src="../figures/scene.svg" width="364" alt="장면 설명 점수는 100점 만점에 1차 85.77점, 2차 86.09점, 3차와 4차 86.78점입니다."></picture><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/schedule-dark.svg"><img src="../figures/schedule.svg" width="364" alt="36건 중 5차와 6차는 각 24건(66.7%), 7차는 23건(63.9%), 8차는 27건(75.0%)의 파일 구성이 기준 일정과 일치했습니다."></picture></p>

<h3>1~4차 · 장면 설명 점수</h3>

<ul class="report-list"><li>사진과 영상 96개에서 인물·행동·장면 특징에 관한 설명 285개를 AI로 평가</li><li>의미 일치 80점, 표현의 자연스러움 20점으로 배점</li><li>항목별 점수의 평균을 Scene Score로 사용</li></ul>

<table><thead><tr><th scope="col">차수</th><th scope="col">대표 조건</th><th scope="col">장면 설명 점수</th></tr></thead><tbody><tr><th scope="row">1차</th><td>장면 설명 지침 수정</td><td>85.77 / 100</td></tr><tr><th scope="row">2차</th><td>기본 프레임 324장</td><td>86.09 / 100</td></tr><tr><th scope="row">3차</th><td>긴 변 1,024px</td><td>86.78 / 100</td></tr><tr><th scope="row">4차</th><td>입력 한도 축소</td><td>86.78 / 100</td></tr></tbody></table>

<h3>설명 지침과 프레임 수</h3>

<ul class="report-list"><li>1차 설명 지침 수정 후 평균 83.74 → 85.77점</li><li>한국어 지침을 추가로 다듬은 뒤 얻은 86.09점을 2차 기준으로 사용</li><li>2차에서 비교한 네 조건 중 기본 프레임 324장을 사용한 조건이 최고점</li></ul>

<h3>해상도와 입력 한도</h3>

<ul class="report-list"><li>3차에 이미지의 긴 변을 768px에서 1,024px로 확대</li><li>285개 항목 중 100개 항목에서 점수 상승, 88개 항목에서 하락</li><li>음수대를 설명한 항목은 20 → 94점, 그림책을 놓친 항목은 100 → 55점</li><li>4차에 1,024px를 유지하고 입력 한도를 줄인 결과, 평균 86.78점 유지</li></ul>

<h3>5~8차 · 촬영 일정 일치율</h3>

<ul class="report-list"><li>촬영 일정 9개를 한국어·영어·일본어·중국어 간체로 분류해 총 36건 평가</li><li>Event Exact Match는 각 일정의 파일을 누락이나 혼입 없이 정확히 묶은 비율</li><li>8차에서 배점이 바뀌어 5~8차 공통 지표인 일정 일치율로 비교</li><li>차수별 대표 조건에서 처음 실행한 결과를 사용</li></ul>

<table><thead><tr><th scope="col">차수</th><th scope="col">대표 조건</th><th scope="col">일치 건수</th><th scope="col">일치율</th></tr></thead><tbody><tr><th scope="row">5차</th><td>분류 지침 수정</td><td>24 / 36</td><td>66.7%</td></tr><tr><th scope="row">6차</th><td>추론 강도 상향</td><td>24 / 36</td><td>66.7%</td></tr><tr><th scope="row">7차</th><td>앞뒤 파일 정보 제외</td><td>23 / 36</td><td>63.9%</td></tr><tr><th scope="row">8차</th><td>추가 장면으로 재검토</td><td>27 / 36</td><td>75.0%</td></tr></tbody></table>

<ul class="report-list"><li>7차에서 앞뒤 파일 정보를 제외하자 한국어 분류에서 오류 1건 추가</li><li>8차에서는 같은 나들이를 네 언어에서 모두 올바르게 분류해 4건 복구</li><li>기존에 맞힌 일정에서 새로 발생한 오류 0건</li></ul>

<h3>재검토 강도에 따른 분류 점수</h3>

<ul class="report-list"><li>7차 초안에 같은 장면을 추가하고 8차 재검토 단계의 추론 강도만 변경</li><li>파일 구성의 완전 일치와 부분 일치에 각각 4점, 폴더명과 장소명에 각각 1점 배정</li></ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/review-dark.svg"><img src="../figures/review.svg" width="574" alt="분류 점수는 10점 만점에 7차 초안 7.30점, 같은 초안을 8차에서 중간 강도로 재검토하면 7.42점, 높은 강도로 재검토하면 7.83점입니다."></picture></p>

<ul class="report-list"><li>높은 강도로 재검토한 뒤 초안보다 일정 4건과 폴더명 1건을 더 맞힘</li><li>장소명은 두 조건 모두 108건 중 71건 일치</li></ul>

<h3>실험 데이터</h3>

<p><a href="../figures/imgest-rounds.csv">1~8차 측정값 (CSV)</a> &nbsp; · &nbsp; <a href="../figures/imgest-review.csv">재검토 강도별 점수 (CSV)</a></p>

<hr>

<p><a href="frame-sampling.md">← 이전 실험</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="imgest-metadata.md">다음 실험 →</a></p>
