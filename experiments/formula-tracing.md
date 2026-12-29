<p><sub><a href="https://github.com/yooongZa">← 프로필</a> &nbsp; · &nbsp; <a href="../LINEAR.md">1단 보기</a> &nbsp; / &nbsp; 실험 04 &nbsp; · &nbsp; Tabledown · Codex 스킬 &nbsp; · &nbsp; 2026.12.28</sub></p>

<h1>셀 일괄 처리와 캐싱에 따른 엑셀 수식 추적 시간 변화</h1>

<ul>
  <li>참조한 셀을 추적해 엑셀의 계산 흐름을 XML로 출력하는 시간의 중앙값 <strong>826 → 705ms</strong></li>
  <li>수식 10개 중 9개에서 추적 시간 단축. 가장 오래 걸린 수식은 <strong>약 1초 단축</strong></li>
  <li>수식 10개 모두 기존 버전과 변경 버전의 XML이 바이트 단위까지 일치</li>
</ul>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="../figures/excel-dark.svg"><img src="../figures/excel.svg" width="364" alt="전체 수식의 추적 시간 중앙값은 826ms에서 705ms로, XLSB는 864ms에서 715ms로, XLSX는 218ms에서 217ms로 줄었습니다."></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="../figures/formula-gains-dark.svg"><img src="../figures/formula-gains.svg" width="364" alt="10개 수식 중 9개에서 추적 시간이 줄었습니다. t10은 35.9% 줄었고 t09는 0.2% 늘었습니다."></picture></p>

<p align="center"><sub>그림 1. &nbsp; 파일 형식별 추적 시간 중앙값과 개별 수식의 단축률. 음수는 시간 증가</sub></p>

<h2>파일 형식에 따른 시간 차이</h2>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">수식</th><th scope="col" nowrap="nowrap">기존</th><th scope="col" nowrap="nowrap">변경 후</th><th scope="col" nowrap="nowrap">단축률</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left">전체 10개</th><td align="right">826.0 ms</td><td align="right">705.4 ms</td><td align="right" nowrap="nowrap">14.6%</td></tr>
    <tr><th scope="row" align="left">XLSB 8개</th><td align="right">864.0 ms</td><td align="right">715.3 ms</td><td align="right" nowrap="nowrap">17.2%</td></tr>
    <tr><th scope="row" align="left">XLSX 2개</th><td align="right">217.5 ms</td><td align="right">216.6 ms</td><td align="right" nowrap="nowrap">0.4%</td></tr>
  </tbody>
</table>

<ul>
  <li>XLSB &nbsp; 8개 모두 단축. 가장 오래 걸리던 t10은 2,772.8 → 1,776.5ms로 35.9% 단축</li>
  <li>XLSX &nbsp; t08은 약 2.3ms 단축, t09는 약 0.4ms 증가. 두 수식 모두 기존과 변경 후의 측정 범위가 겹침</li>
</ul>

<details>
<summary>수식 10개의 추적 시간 중앙값과 단축률</summary>

<table>
  <thead><tr><th scope="col" nowrap="nowrap">수식</th><th scope="col" nowrap="nowrap">형식</th><th scope="col">기존(ms)</th><th scope="col">변경(ms)</th><th scope="col" nowrap="nowrap">단축률</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left" nowrap="nowrap">t01</th><td>XLSB</td><td align="right" nowrap="nowrap">786.23</td><td align="right" nowrap="nowrap">677.83</td><td align="right" nowrap="nowrap">13.8%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t02</th><td>XLSB</td><td align="right" nowrap="nowrap">815.53</td><td align="right" nowrap="nowrap">704.21</td><td align="right" nowrap="nowrap">13.6%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t03</th><td>XLSB</td><td align="right" nowrap="nowrap">836.39</td><td align="right" nowrap="nowrap">706.65</td><td align="right" nowrap="nowrap">15.5%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t04</th><td>XLSB</td><td align="right" nowrap="nowrap">1,139.23</td><td align="right" nowrap="nowrap">868.86</td><td align="right" nowrap="nowrap">23.7%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t05</th><td>XLSB</td><td align="right" nowrap="nowrap">891.55</td><td align="right" nowrap="nowrap">724.02</td><td align="right" nowrap="nowrap">18.8%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t06</th><td>XLSB</td><td align="right" nowrap="nowrap">910.65</td><td align="right" nowrap="nowrap">738.57</td><td align="right" nowrap="nowrap">18.9%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t07</th><td>XLSB</td><td align="right" nowrap="nowrap">795.58</td><td align="right" nowrap="nowrap">673.01</td><td align="right" nowrap="nowrap">15.4%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t08</th><td>XLSX</td><td align="right" nowrap="nowrap">217.58</td><td align="right" nowrap="nowrap">215.25</td><td align="right" nowrap="nowrap">1.1%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t09</th><td>XLSX</td><td align="right" nowrap="nowrap">217.47</td><td align="right" nowrap="nowrap">217.86</td><td align="right">−0.2%</td></tr>
    <tr><th scope="row" align="left" nowrap="nowrap">t10</th><td>XLSB</td><td align="right" nowrap="nowrap">2,772.83</td><td align="right" nowrap="nowrap">1,776.47</td><td align="right" nowrap="nowrap">35.9%</td></tr>
  </tbody>
</table>

<ul>
  <li>t09의 세 번 측정 범위는 기존 217.13~221.77ms, 변경 후 217.02~218.10ms</li>
  <li>단축률은 반올림하기 전의 측정값으로 계산</li>
</ul>

</details>

<h2>XLSB 처리에서 줄인 반복 작업</h2>

<ul>
  <li>시트마다 셀을 모아 1,024개 또는 131,072자에 도달하면 한 번에 전달</li>
  <li>한 파일 안에서 같은 셀 주소를 반복해서 검사하지 않도록 최대 16,384개 결과를 저장해 재사용</li>
  <li>셀 값에 따라 달라지지 않는 서식은 최대 256개까지 판정 결과를 재사용</li>
  <li>세 변경을 동시에 적용해 각 변경이 속도에 기여한 정도는 따로 측정하지 못함</li>
</ul>

<h2>측정 방법과 결과 검증</h2>

<ul>
  <li>엑셀 파일 4개에서 수식 10개를 골라 같은 iMac에서 버전당 세 번씩 총 60회 실행</li>
  <li>매번 새 프로세스가 시작해 XML 출력을 마치고 종료할 때까지 측정. 매회 먼저 실행할 버전을 교대</li>
  <li>수식별로 세 번 측정한 시간의 중앙값을 구하고, 이 값 10개의 중앙값으로 두 버전을 비교</li>
  <li>저장된 파일을 읽는 스킬의 처리 시간만 측정. 엑셀 앱 조작과 수식 재계산은 측정에서 제외</li>
</ul>

<details>
<summary>실행 환경과 XML 검증 범위</summary>

<ul>
  <li>iMac · macOS 27.3.1 · Python 3.12.13 · Node.js 25.8.2 · SheetJS CE 0.20.3</li>
  <li>대상 셀을 지정한 뒤 <code>--cell</code>과 <code>--xml</code> 옵션으로 수식 추적 실행</li>
  <li>한 수식에서 얻은 XML 6개의 해시를 비교해 출력이 동일함을 확인</li>
  <li>두 버전의 출력이 일치해도 수식의 참조 관계를 빠짐없이 추적했는지는 별도 검증 필요</li>
</ul>

</details>

<p><sub>데이터 (CSV) &nbsp; <a href="../figures/formula-tracing.csv">형식별 요약</a> &nbsp; · &nbsp; <a href="../figures/formula-cases.csv">수식별 중앙값</a> &nbsp; · &nbsp; <a href="../figures/formula-runs.csv">60회 측정값</a></sub></p>

<hr>

<p align="center"><a href="qwen-pruning.md">← Qwen3 프루닝</a> &nbsp; · &nbsp; <a href="../README.md">목록</a> &nbsp; · &nbsp; <a href="frame-sampling.md">프레임 추출 →</a></p>
