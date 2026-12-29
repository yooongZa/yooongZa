<p><sub><a href="../README.md">← 포트폴리오</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; Tabledown · Excel &nbsp; / &nbsp; Accelerating Formula Tracing &nbsp; / &nbsp; 2026. 12. 28.</sub></p>

<h1>셀 일괄 처리와 캐싱에 따른 엑셀 수식 추적 시간 변화</h1>

<ul class="report-list"><li>Tabledown의 Codex 스킬에서 수식 추적 시간 중앙값 826 → 705ms (14.6% 단축)</li><li>XLSB 수식 8개 모두 단축, XLSX 수식 2개는 변화 폭이 작음</li><li>가장 오래 걸리던 수식의 추적 시간 2.773 → 1.776초</li></ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/excel-dark.svg"><img src="../figures/excel.svg" width="450" alt="전체 수식의 추적 시간 중앙값은 826ms에서 705ms로, XLSB는 864ms에서 715ms로, XLSX는 218ms에서 217ms로 줄었습니다."></picture></p>

<h3>Tabledown의 Codex 스킬에서 바꾼 부분</h3>

<ul class="report-list"><li>XLSB 파일에서 시트별로 최대 1,024개 셀을 묶어 전달</li><li>같은 파일 안에서 셀 주소 검사 결과 재사용</li><li>셀 값과 무관한 서식은 한 번만 판정</li></ul>

<table><thead><tr><th scope="col">수식</th><th scope="col">기존 스킬</th><th scope="col">최적화 후</th><th scope="col">단축률</th></tr></thead><tbody><tr><th scope="row">전체 10개</th><td>826.0 ms</td><td>705.4 ms</td><td>14.6%</td></tr><tr><th scope="row">XLSB 8개</th><td>864.0 ms</td><td>715.3 ms</td><td>17.2%</td></tr><tr><th scope="row">XLSX 2개</th><td>217.5 ms</td><td>216.6 ms</td><td>0.4%</td></tr></tbody></table>

<h3>수식 10개의 추적 시간</h3>

<ul class="report-list"><li>같은 iMac에서 엑셀 파일 4개를 대상으로 기존 스킬과 최적화 버전을 번갈아 실행</li><li>프로그램 시작부터 XML 출력 완료까지 수식마다 세 번씩 측정</li><li>수식별 중앙값 10개를 구하고 그 중앙값으로 두 버전을 비교</li></ul>

<h3>느려진 수식과 출력 대조</h3>

<ul class="report-list"><li>XLSX 수식 하나는 217.5 → 217.9ms로 약 0.2% 증가</li><li>수식 10개 모두 두 버전의 XML 출력이 바이트 단위까지 일치</li><li>엑셀 수식 자체의 정확도는 별도 검증 필요</li></ul>

<h3>실험 데이터</h3>

<p><a href="../figures/formula-tracing.csv">수식 추적 시간 (CSV)</a> &nbsp; · &nbsp; <a href="../figures/formula-cases.csv">수식별 측정값 (CSV)</a></p>

<hr>

<p><a href="qwen-pruning.md">← 이전 실험</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="frame-sampling.md">다음 실험 →</a></p>
