<p><sub><a href="../README.md">← 포트폴리오</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; IMgest · Video &nbsp; / &nbsp; Exact vs. Keyframe Sampling &nbsp; / &nbsp; 2026. 09. 29. / 12. 12.</sub></p>

<h1>프레임 추출 방식에 따른 처리 시간과 시점 오차</h1>

<ul class="report-list"><li>인접 키프레임 사용 시 이미지 준비 시간 평균 12.31 → 5.17초 (58.0% 단축)</li><li>목표 시점과 실제 추출 시점의 차이는 최대 0.587초</li><li>짧은 동작이 달라진 사례 확인 · 서 있는 모습과 기어가는 모습</li></ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/video-dark.svg"><img src="../figures/video.svg" width="364" alt="이미지 105장 준비 시간은 목표 시점에서 12.31초, 인접 키프레임에서 5.17초로 58.0% 줄었습니다."></picture><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/scores-dark.svg"><img src="../figures/scores.svg" width="364" alt="파일 96개에서 입력 이미지가 324장, 466장, 508장, 694장일 때 장면 설명 평균 점수는 각각 86.09점, 85.80점, 85.55점, 85.21점입니다."></picture></p>

<h3>이미지 105장 준비 시간</h3>

<ul class="report-list"><li>9월에 영상 35편과 사진 3장으로 이미지 105장 준비</li><li>같은 iMac에서 지정 시점 추출과 인접 키프레임 추출을 두 번씩 측정</li><li>두 번째 측정에서 실행 순서를 바꾸고 두 방식 모두 AI 응답 시간 제외</li></ul>

<table><thead><tr><th scope="col">프레임 선택</th><th scope="col">1회</th><th scope="col">2회</th><th scope="col">평균</th></tr></thead><tbody><tr><th scope="row">목표 시점</th><td>12.62초</td><td>12.00초</td><td>12.31초</td></tr><tr><th scope="row">인접 키프레임</th><td>5.21초</td><td>5.13초</td><td>5.17초</td></tr></tbody></table>

<h3>목표 시점과의 차이</h3>

<ul class="report-list"><li>9.56초짜리 별도 영상으로 추출 시점에 따른 동작 차이 확인</li><li>인접 키프레임인 4.20초에는 서 있는 모습, 목표 시점인 4.78초에는 기어가는 모습</li></ul>

<h3>이미지 수에 따른 장면 설명 점수</h3>

<ul class="report-list"><li>12월에 별도 표본 96개로 입력 이미지 수를 바꿔 장면 설명 점수 비교</li><li>긴 변을 768px로 고정하고 인물·행동·장면 특징을 설명한 285개 항목을 AI로 채점</li></ul>

<table><thead><tr><th scope="col">입력 이미지</th><th scope="col">평균 점수</th><th scope="col">상승</th><th scope="col">하락</th></tr></thead><tbody><tr><th scope="row">324장</th><td>86.09 / 100</td><td>기준</td><td>기준</td></tr><tr><th scope="row">466장</th><td>85.80 / 100</td><td>85개</td><td>91개</td></tr><tr><th scope="row">508장</th><td>85.55 / 100</td><td>80개</td><td>107개</td></tr><tr><th scope="row">694장</th><td>85.21 / 100</td><td>84개</td><td>105개</td></tr></tbody></table>

<ul class="report-list"><li>이미지를 324장에서 694장으로 늘렸을 때 점수 상승 84개, 하락 105개, 동일 96개</li><li>조건별 측정이 한 번뿐이므로 다른 영상에도 같은 결과가 나오는지는 추가 검증 필요</li></ul>

<h3>실험 데이터</h3>

<p><a href="../figures/frame-sampling.csv">이미지 준비 시간 (CSV)</a> &nbsp; · &nbsp; <a href="../figures/frame-scores.csv">장면 설명 점수 (CSV)</a></p>

<hr>

<p><a href="formula-tracing.md">← 이전 실험</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="imgest-rounds.md">다음 실험 →</a></p>
