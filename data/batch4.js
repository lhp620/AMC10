// AMC 10 Problem Sets — Batch 4 (Weeks 16–20)
// Auto-parsed from AMC10_Problem_Sets_Batch4_Weeks16-20.md

window.AMC10_BATCHES = window.AMC10_BATCHES || [];

window.AMC10_BATCHES.push({
  batchId: 4,
  title: "Batch 4 — Weeks 16–20",
  weeks: [
    // ═══════════════════════════════════════════════
    // WEEK 16: Sequences & Recursion
    // ═══════════════════════════════════════════════
    {
      id: "week16",
      week: 16,
      title: "Sequences & Recursion",
      icon: "🔁",
      recap: `
        <h3>Arithmetic Sequences</h3>
        <ul>
          <li>nth term: <span class="math">a_n = a_1 + (n-1)d</span></li>
          <li>Sum: <span class="math">S = \\\\frac{n(a_1 + a_n)}{2}</span></li>
        </ul>
        <h3>Geometric Sequences</h3>
        <ul>
          <li>nth term: <span class="math">a_n = a_1 \\\\cdot r^{n-1}</span></li>
          <li>Sum: <span class="math">S = \\\\frac{a_1(1-r^n)}{1-r}</span></li>
          <li>Infinite sum (<span class="math">|r|<1</span>): <span class="math">S = \\\\frac{a_1}{1-r}</span></li>
        </ul>
        <h3>Recursive Sequences</h3>
        <p>Compute several terms and look for a <strong>cycle</strong> (period). For "find the 2026th term" → reduce 2026 mod period.</p>
        <h3>Telescoping</h3>
        <p>Partial fractions or factoring to cancel consecutive terms.</p>
      `,
      problems: [
        {
          id: "w16p1", difficulty: 1,
          statement: `An arithmetic sequence has first term 5 and common difference 3. Find the 20th term and the sum of the first 20 terms.`,
          answer: "a₂₀ = 62, S₂₀ = 670",
          solution: `<span class="math">a_{20} = 5 + 19 \\\\times 3 = 62</span>. <span class="math">S_{20} = 20 \\\\times \\\\frac{5+62}{2} = \\\\boxed{670}</span>.`
        },
        {
          id: "w16p2", difficulty: 1,
          statement: `A geometric sequence has first term 3 and common ratio 2. Find the sum of the first 8 terms.`,
          answer: "765",
          solution: `<span class="math">S_8 = 3 \\\\cdot \\\\frac{2^8 - 1}{2-1} = 3(255) = \\\\boxed{765}</span>.`
        },
        {
          id: "w16p3", difficulty: 1,
          statement: `A sequence is defined by <span class="math">a_1 = 2</span>, <span class="math">a_{n+1} = 3a_n - 4</span>. Find <span class="math">a_2, a_3, a_4</span>.`,
          answer: "All equal 2",
          solution: `<span class="math">a_2 = 3(2)-4 = 2</span>. <span class="math">a_3 = 2</span>. <span class="math">a_4 = 2</span>. The sequence is constant: every term is <span class="math">\\\\boxed{2}</span> (fixed point of <span class="math">f(x)=3x-4</span>).`
        },
        {
          id: "w16p4", difficulty: 2,
          statement: `The Fibonacci sequence <span class="math">a_1=1, a_2=1, a_n=a_{n-1}+a_{n-2}</span>. What is the remainder when <span class="math">a_{30}</span> is divided by 5?`,
          answer: "0",
          solution: `Fibonacci mod 5 has Pisano period 20.<br><span class="math">a_{30} \\\\bmod 5 = a_{10} \\\\bmod 5 = \\\\boxed{0}</span>.`
        },
        {
          id: "w16p5", difficulty: 2,
          statement: `The sum of an infinite geometric series is 12, and the first term is 8. Find the common ratio.`,
          answer: "1/3",
          solution: `<span class="math">12 = \\\\frac{8}{1-r} \\\\Rightarrow 1-r = \\\\frac{2}{3} \\\\Rightarrow r = \\\\boxed{1/3}</span>.`
        },
        {
          id: "w16p6", difficulty: 2,
          statement: `A sequence is defined by <span class="math">a_1 = 5</span> and <span class="math">a_{n+1} = \\\\frac{1}{1-a_n}</span>. Find <span class="math">a_{2026}</span>.`,
          answer: "5",
          solution: `<span class="math">a_1=5, a_2=-1/4, a_3=4/5, a_4=5, \\\\ldots</span> Period = 3.<br><span class="math">2026 \\\\bmod 3 = 1</span>, so <span class="math">a_{2026} = a_1 = \\\\boxed{5}</span>.`
        },
        {
          id: "w16p7", difficulty: 2,
          statement: `Find the sum: <span class="math">\\\\frac{1}{1 \\\\cdot 3} + \\\\frac{1}{3 \\\\cdot 5} + \\\\frac{1}{5 \\\\cdot 7} + \\\\cdots + \\\\frac{1}{99 \\\\cdot 101}</span>.`,
          answer: "50/101",
          solution: `Partial fractions: <span class="math">\\\\frac{1}{(2k-1)(2k+1)} = \\\\frac{1}{2}\\\\left[\\\\frac{1}{2k-1} - \\\\frac{1}{2k+1}\\\\right]</span>.<br>Telescoping: <span class="math">\\\\frac{1}{2}\\\\left[1 - \\\\frac{1}{101}\\\\right] = \\\\frac{1}{2} \\\\cdot \\\\frac{100}{101} = \\\\boxed{50/101}</span>.`
        },
        {
          id: "w16p8", difficulty: 3,
          statement: `A sequence satisfies <span class="math">a_1=1, a_2=2</span>, and <span class="math">a_n = \\\\frac{a_{n-1}^2}{a_{n-2}}</span>. Find <span class="math">a_{10}</span>.`,
          answer: "512",
          solution: `<span class="math">a_3=4, a_4=8, a_5=16, \\\\ldots</span> Pattern: <span class="math">a_n = 2^{n-1}</span>.<br>Verify: <span class="math">(2^{n-2})^2 / 2^{n-3} = 2^{n-1}</span> ✓. <span class="math">a_{10} = 2^9 = \\\\boxed{512}</span>.`
        },
        {
          id: "w16p9", difficulty: 3,
          statement: `An arithmetic and geometric sequence both start with 1 and have the same second term. The geometric sequence's third term exceeds the arithmetic's by 2. Find the 4th term of the geometric sequence.`,
          answer: "7 + 5√2",
          solution: `Let <span class="math">d = r-1</span>. Then <span class="math">r^2 - (1+2d) = 2 \\\\Rightarrow r^2 - 2r - 1 = 0 \\\\Rightarrow r = 1+\\\\sqrt{2}</span>.<br><span class="math">r^3 = (1+\\\\sqrt{2})^3 = \\\\boxed{7+5\\\\sqrt{2}}</span>.`
        },
        {
          id: "w16p10", difficulty: 3,
          statement: `Define <span class="math">a_1=20, a_2=26</span>, <span class="math">a_n = 2a_{n-1} - a_{n-2} + 2</span>. Find <span class="math">a_{20}</span>.`,
          answer: "476",
          solution: `Differences: 6, 8, 10, 12, … (arithmetic with <span class="math">d=2</span>).<br><span class="math">a_n = 20 + (n-1)(n+4)</span>.<br><span class="math">a_{20} = 20 + 19 \\\\times 24 = \\\\boxed{476}</span>.`
        }
      ],
      amcRefs: [
        { year: 2004, contest: "AMC 10A", number: 15, difficulty: "Medium", topic: "Arithmetic sequence with constraints" },
        { year: 2007, contest: "AMC 10B", number: 16, difficulty: "Medium", topic: "Geometric series sum" },
        { year: 2011, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Recursive sequence with period" },
        { year: 2014, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Telescoping sum" },
        { year: 2016, contest: "AMC 10B", number: 16, difficulty: "Hard", topic: "Fibonacci-type recursion mod n" },
        { year: 2018, contest: "AMC 10A", number: 17, difficulty: "Hard", topic: "Sequence defined by recursion" },
        { year: 2022, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Arithmetic + geometric combined" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 17: Rates, Mixtures & AM-GM Inequality
    // ═══════════════════════════════════════════════
    {
      id: "week17",
      week: 17,
      title: "Rates, Mixtures & AM-GM Inequality",
      icon: "⚗️",
      recap: `
        <h3>Rate Problems</h3>
        <ul>
          <li>Rate × Time = Work (or Distance)</li>
          <li>Combined rates: <span class="math">\\\\frac{1}{a} + \\\\frac{1}{b}</span></li>
          <li>Round-trip average speed: <span class="math">\\\\frac{2v_1 v_2}{v_1 + v_2}</span> (harmonic mean)</li>
        </ul>
        <h3>Mixture Problems</h3>
        <p>Amount of substance = concentration × volume. When mixing: total substance = sum of parts.</p>
        <h3>AM-GM Inequality</h3>
        <p><span class="math">\\\\frac{a_1+a_2+\\\\cdots+a_n}{n} \\\\ge (a_1 a_2 \\\\cdots a_n)^{1/n}</span>. Equality when all <span class="math">a_i</span> are equal.</p>
      `,
      problems: [
        {
          id: "w17p1", difficulty: 1,
          statement: `Alice paints a room in 6 hours, Bob in 4 hours. How long together?`,
          answer: "12/5 hours",
          solution: `Rate = <span class="math">\\\\frac{1}{6}+\\\\frac{1}{4} = \\\\frac{5}{12}</span>. Time = <span class="math">\\\\frac{12}{5} = \\\\boxed{2.4 \\\\text{ hours}}</span>.`
        },
        {
          id: "w17p2", difficulty: 1,
          statement: `Find the minimum value of <span class="math">x + \\\\frac{4}{x}</span> for <span class="math">x > 0</span>.`,
          answer: "4",
          solution: `By AM-GM: <span class="math">x + \\\\frac{4}{x} \\\\ge 2\\\\sqrt{4} = \\\\boxed{4}</span>. Equality at <span class="math">x=2</span>.`
        },
        {
          id: "w17p3", difficulty: 1,
          statement: `A 200-gram solution is 30% acid. How much water must be added to make it 20% acid?`,
          answer: "100 grams",
          solution: `Acid = 60g. After adding <span class="math">w</span> grams water: <span class="math">\\\\frac{60}{200+w}=0.20 \\\\Rightarrow w = \\\\boxed{100}</span> grams.`
        },
        {
          id: "w17p4", difficulty: 2,
          statement: `A car goes A→B at 40 mph and returns at 60 mph. What is the average speed?`,
          answer: "48 mph",
          solution: `Average = <span class="math">\\\\frac{2(40)(60)}{40+60} = \\\\frac{4800}{100} = \\\\boxed{48}</span> mph. (NOT 50 — more time at slower speed.)`
        },
        {
          id: "w17p5", difficulty: 2,
          statement: `Find the maximum value of <span class="math">xy</span> if <span class="math">x+y=20</span> and <span class="math">x,y>0</span>.`,
          answer: "100",
          solution: `By AM-GM: <span class="math">\\\\frac{x+y}{2} \\\\ge \\\\sqrt{xy} \\\\Rightarrow xy \\\\le 100</span>. Equality at <span class="math">x=y=10</span>. Max = <span class="math">\\\\boxed{100}</span>.`
        },
        {
          id: "w17p6", difficulty: 2,
          statement: `Pipe A fills a pool in 10h, B in 15h, C drains it in 30h. All three open — how long to fill?`,
          answer: "7.5 hours",
          solution: `Rate = <span class="math">\\\\frac{1}{10}+\\\\frac{1}{15}-\\\\frac{1}{30} = \\\\frac{3+2-1}{30} = \\\\frac{4}{30} = \\\\frac{2}{15}</span>.<br>Time = <span class="math">\\\\frac{15}{2} = \\\\boxed{7.5}</span> hours.`
        },
        {
          id: "w17p7", difficulty: 2,
          statement: `Two trains 300 miles apart approach each other at 50 and 70 mph. A fly at 80 mph bounces between them. How far does the fly travel before they meet?`,
          answer: "200 miles",
          solution: `Time to meet: <span class="math">300/120 = 2.5</span> hours. Fly: <span class="math">80 \\\\times 2.5 = \\\\boxed{200}</span> miles.`
        },
        {
          id: "w17p8", difficulty: 3,
          statement: `Find the minimum value of <span class="math">\\\\left(x + \\\\frac{1}{x}\\\\right)^2 - 2</span> for <span class="math">x > 0</span>.`,
          answer: "2",
          solution: `Let <span class="math">u = x+1/x \\\\ge 2</span> by AM-GM. <span class="math">f(u) = u^2 - 2</span>. Min at <span class="math">u=2</span>: <span class="math">4-2 = \\\\boxed{2}</span>.`
        },
        {
          id: "w17p9", difficulty: 3,
          statement: `A 100L tank is 80% alcohol. Every minute, 5L of mixture is removed and replaced with water. What is the concentration after 4 minutes?`,
          answer: "130321/200000 ≈ 65.16%",
          solution: `Each replacement keeps fraction <span class="math">19/20</span> of alcohol.<br>After 4 min: <span class="math">0.80 \\\\times (19/20)^4 = \\\\frac{4}{5} \\\\times \\\\frac{130321}{160000} = \\\\boxed{\\\\frac{130321}{200000} \\\\approx 65.16\\\\%}</span>.`
        },
        {
          id: "w17p10", difficulty: 3,
          statement: `Positive reals <span class="math">x,y,z</span> satisfy <span class="math">x+y+z=9</span>. Find the minimum of <span class="math">\\\\frac{1}{x}+\\\\frac{4}{y}+\\\\frac{9}{z}</span>.`,
          answer: "4",
          solution: `By Cauchy-Schwarz (Titu's Lemma): <span class="math">\\\\frac{1^2}{x}+\\\\frac{2^2}{y}+\\\\frac{3^2}{z} \\\\ge \\\\frac{(1+2+3)^2}{x+y+z} = \\\\frac{36}{9} = \\\\boxed{4}</span>.<br>Equality at <span class="math">x=3/2, y=3, z=9/2</span>.`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10A", number: 12, difficulty: "Medium", topic: "Combined work rate" },
        { year: 2006, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Average speed (harmonic mean)" },
        { year: 2009, contest: "AMC 10B", number: 15, difficulty: "Medium", topic: "Mixture problem" },
        { year: 2012, contest: "AMC 10B", number: 16, difficulty: "Medium-Hard", topic: "Rate problem with multiple travelers" },
        { year: 2015, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "AM-GM optimization" },
        { year: 2018, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Complex rate problem" },
        { year: 2023, contest: "AMC 10B", number: 16, difficulty: "Hard", topic: "Mixture with repeated replacement" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 18: Diophantine Equations & Parity
    // ═══════════════════════════════════════════════
    {
      id: "week18",
      week: 18,
      title: "Diophantine Equations & Parity",
      icon: "🔢",
      recap: `
        <h3>Diophantine Equations</h3>
        <p>Equations where we seek <strong>integer</strong> solutions.</p>
        <ul>
          <li><strong>Factoring:</strong> Rearrange and factor, often with SFFT</li>
          <li><strong>Modular arithmetic:</strong> Show no solutions by checking mod 2, 3, or 4</li>
          <li><strong>Bounding:</strong> Find the range, then check candidates</li>
        </ul>
        <h3>Parity Facts</h3>
        <ul>
          <li><span class="math">n^2 \\\\equiv 0</span> or <span class="math">1 \\\\pmod{4}</span></li>
          <li>Sum of two squares ≡ 0, 1, or 2 (mod 4) — never 3</li>
          <li><span class="math">x^2 - y^2 = (x-y)(x+y)</span>: both factors have same parity</li>
        </ul>
      `,
      problems: [
        {
          id: "w18p1", difficulty: 1,
          statement: `Find all pairs of positive integers <span class="math">(x,y)</span> with <span class="math">x^2 - y^2 = 24</span>.`,
          answer: "(7,5) and (5,1)",
          solution: `<span class="math">(x-y)(x+y)=24</span>. Same-parity factor pairs: (2,12), (4,6).<br><span class="math">(2,12) \\\\Rightarrow x=7, y=5</span>. <span class="math">(4,6) \\\\Rightarrow x=5, y=1</span>.<br>Answer: <span class="math">\\\\boxed{(7,5) \\\\text{ and } (5,1)}</span>.`
        },
        {
          id: "w18p2", difficulty: 1,
          statement: `Show that <span class="math">x^2 + y^2 = 3</span> has no integer solutions.`,
          answer: "Proof",
          solution: `Squares mod 4: 0 or 1. So <span class="math">x^2+y^2 \\\\equiv 0, 1, \\\\text{or } 2 \\\\pmod{4}</span>. But <span class="math">3 \\\\equiv 3 \\\\pmod{4}</span>. No solutions. ✓`
        },
        {
          id: "w18p3", difficulty: 1,
          statement: `How many ordered pairs <span class="math">(x,y)</span> of positive integers satisfy <span class="math">x+y=15</span> with <span class="math">x < y</span>?`,
          answer: "7",
          solution: `<span class="math">x</span> ranges from 1 to 7 (since <span class="math">x < 7.5</span>). That's <span class="math">\\\\boxed{7}</span> pairs.`
        },
        {
          id: "w18p4", difficulty: 2,
          statement: `Find all integer solutions to <span class="math">x^3 - x = 60</span>.`,
          answer: "x = 4",
          solution: `<span class="math">x(x-1)(x+1) = 60</span>. Three consecutive integers: <span class="math">3 \\\\times 4 \\\\times 5 = 60 \\\\Rightarrow x = \\\\boxed{4}</span>.`
        },
        {
          id: "w18p5", difficulty: 2,
          statement: `How many ordered pairs of positive integers <span class="math">(x,y)</span> satisfy <span class="math">2x+3y=60</span>?`,
          answer: "9",
          solution: `<span class="math">x = 30 - 3y/2</span>. For <span class="math">x</span> to be a positive integer: <span class="math">y</span> must be even, <span class="math">y < 20</span>.<br><span class="math">y = 2,4,6,\\\\ldots,18</span>. That's <span class="math">\\\\boxed{9}</span> pairs.`
        },
        {
          id: "w18p6", difficulty: 2,
          statement: `Show that <span class="math">n^2 + n + 1</span> is always odd for any integer <span class="math">n</span>.`,
          answer: "Proof",
          solution: `<span class="math">n^2+n = n(n+1)</span> is always even (consecutive integers). So <span class="math">n^2+n+1 = \\\\text{even}+1 = \\\\text{odd}</span>. ✓`
        },
        {
          id: "w18p7", difficulty: 2,
          statement: `How many ordered pairs of non-negative integers <span class="math">(a,b)</span> satisfy <span class="math">a^2+b^2=100</span>?`,
          answer: "4",
          solution: `Check each <span class="math">a \\\\le 10</span>: <span class="math">a=0: b=10</span> ✓, <span class="math">a=6: b=8</span> ✓, <span class="math">a=8: b=6</span> ✓, <span class="math">a=10: b=0</span> ✓. Others fail.<br>Answer: <span class="math">\\\\boxed{4}</span> pairs.`
        },
        {
          id: "w18p8", difficulty: 3,
          statement: `How many ordered triples of positive integers <span class="math">(a,b,c)</span> satisfy <span class="math">a+b+c=12</span> and <span class="math">abc=30</span>?`,
          answer: "6",
          solution: `<span class="math">30 = 2 \\\\times 3 \\\\times 5</span>. Check unordered triples with product 30 and sum 12: only <span class="math">\\\\{1,5,6\\\\}</span> works.<br>Ordered triples: <span class="math">3! = \\\\boxed{6}</span>.`
        },
        {
          id: "w18p9", difficulty: 3,
          statement: `Find all pairs of positive integers <span class="math">(x,y)</span> with <span class="math">x < y</span> satisfying <span class="math">\\\\frac{1}{x}+\\\\frac{1}{y}=\\\\frac{1}{10}</span>.`,
          answer: "(11,110), (12,60), (14,35), (15,30)",
          solution: `SFFT: <span class="math">(x-10)(y-10)=100</span>. With <span class="math">x < y</span>, factor pairs of 100 with first < second:<br><span class="math">(1,100), (2,50), (4,25), (5,20)</span> → <span class="math">\\\\boxed{(11,110), (12,60), (14,35), (15,30)}</span>.`
        },
        {
          id: "w18p10", difficulty: 3,
          statement: `Show that there are no integer solutions to <span class="math">x^2 + 3y^2 = 14</span>.`,
          answer: "Proof",
          solution: `Mod 4: <span class="math">x^2 \\\\equiv 0</span> or 1; <span class="math">3y^2 \\\\equiv 0</span> or 3. Possible sums: 0, 1, 3, 0.<br><span class="math">14 \\\\equiv 2 \\\\pmod{4}</span>, which is not achievable. <strong>No solutions.</strong> ✓`
        }
      ],
      amcRefs: [
        { year: 2002, contest: "AMC 10A", number: 16, difficulty: "Medium", topic: "Difference of squares factoring" },
        { year: 2006, contest: "AMC 10B", number: 16, difficulty: "Medium", topic: "Integer solutions counting" },
        { year: 2009, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Parity argument" },
        { year: 2013, contest: "AMC 10B", number: 17, difficulty: "Medium-Hard", topic: "Diophantine with bounding" },
        { year: 2016, contest: "AMC 10A", number: 17, difficulty: "Hard", topic: "SFFT + Diophantine counting" },
        { year: 2019, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Sum of squares mod analysis" },
        { year: 2023, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Factoring Diophantine" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 19: Recursive Counting, Bijections & Derangements
    // ═══════════════════════════════════════════════
    {
      id: "week19",
      week: 19,
      title: "Recursive Counting, Bijections & Derangements",
      icon: "🔄",
      recap: `
        <h3>Recursive Counting</h3>
        <p>Set up a recurrence: let <span class="math">f(n)</span> = number of ways for size <span class="math">n</span>. Express <span class="math">f(n)</span> in terms of smaller values.</p>
        <p>Classic: tiling a <span class="math">2 \\\\times n</span> board → <span class="math">f(n) = f(n-1)+f(n-2)</span></p>
        <h3>Bijections</h3>
        <p>To count hard set A, find easy set B with |A| = |B| via a 1-to-1 correspondence.</p>
        <h3>Derangements</h3>
        <p><span class="math">D(n) = n! \\\\sum_{i=0}^{n} \\\\frac{(-1)^i}{i!}</span></p>
        <p>Small values: D(1)=0, D(2)=1, D(3)=2, D(4)=9, D(5)=44</p>
      `,
      problems: [
        {
          id: "w19p1", difficulty: 1,
          statement: `How many ways can you tile a <span class="math">2 \\\\times 3</span> rectangle with <span class="math">1 \\\\times 2</span> dominoes?`,
          answer: "3",
          solution: `<span class="math">f(1)=1, f(2)=2</span>. <span class="math">f(3)=f(2)+f(1)=2+1=\\\\boxed{3}</span>.`
        },
        {
          id: "w19p2", difficulty: 1,
          statement: `How many derangements of <span class="math">\\\\{1,2,3\\\\}</span> are there? List them.`,
          answer: "2",
          solution: `(2,3,1) and (3,1,2). <span class="math">D(3) = \\\\boxed{2}</span>.`
        },
        {
          id: "w19p3", difficulty: 1,
          statement: `You climb a staircase of 5 steps, taking 1 or 2 steps at a time. How many ways?`,
          answer: "8",
          solution: `<span class="math">f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5)=\\\\boxed{8}</span>.`
        },
        {
          id: "w19p4", difficulty: 2,
          statement: `How many binary strings of length 8 have no two consecutive 1s?`,
          answer: "55",
          solution: `<span class="math">f(n) = f(n-1)+f(n-2)</span>. <span class="math">f(1)=2, f(2)=3</span>.<br><span class="math">f(3)=5, f(4)=8, f(5)=13, f(6)=21, f(7)=34, f(8)=\\\\boxed{55}</span>.`
        },
        {
          id: "w19p5", difficulty: 2,
          statement: `Four letters placed in four addressed envelopes. How many ways can EXACTLY one letter be in the correct envelope?`,
          answer: "8",
          solution: `Choose which 1 is correct: <span class="math">C(4,1)=4</span>. Remaining 3 must be deranged: <span class="math">D(3)=2</span>.<br>Total: <span class="math">4 \\\\times 2 = \\\\boxed{8}</span>.`
        },
        {
          id: "w19p6", difficulty: 2,
          statement: `How many subsets of <span class="math">\\\\{1,2,3,4,5,6,7\\\\}</span> contain no two consecutive integers?`,
          answer: "34",
          solution: `<span class="math">g(n) = g(n-1)+g(n-2)</span>. <span class="math">g(1)=2, g(2)=3</span>.<br><span class="math">g(3)=5, g(4)=8, g(5)=13, g(6)=21, g(7)=\\\\boxed{34}</span>.`
        },
        {
          id: "w19p7", difficulty: 2,
          statement: `A row of 6 squares is colored red or blue such that no three consecutive are the same color. How many colorings?`,
          answer: "26",
          solution: `Track last two: <span class="math">a(n)</span> = same, <span class="math">b(n)</span> = different.<br><span class="math">a(2)=2, b(2)=2</span>. Iterate to <span class="math">n=6</span>: <span class="math">a(6)=10, b(6)=16</span>.<br>Total = <span class="math">\\\\boxed{26}</span>.`
        },
        {
          id: "w19p8", difficulty: 3,
          statement: `A frog jumps +1 or +2 from 0. In how many ways can it reach 10?`,
          answer: "89",
          solution: `<span class="math">f(1)=1, f(2)=2, f(n)=f(n-1)+f(n-2)</span>.<br><span class="math">f(3)=3, \\\\ldots, f(9)=55, f(10)=\\\\boxed{89}</span>.`
        },
        {
          id: "w19p9", difficulty: 3,
          statement: `Five people each write their name on a card. Cards shuffled so no one gets their own. How many ways?`,
          answer: "44",
          solution: `<span class="math">D(5) = 120 \\\\times [1/2-1/6+1/24-1/120] = 120 \\\\times 44/120 = \\\\boxed{44}</span>.`
        },
        {
          id: "w19p10", difficulty: 3,
          statement: `A <span class="math">1 \\\\times n</span> board is tiled with <span class="math">1 \\\\times 1</span> squares (colored red or blue) and <span class="math">1 \\\\times 2</span> dominoes (uncolored). How many outcomes for <span class="math">n=10</span>?`,
          answer: "5741",
          solution: `<span class="math">g(n)=2g(n-1)+g(n-2)</span>. <span class="math">g(1)=2, g(2)=5</span>.<br><span class="math">g(3)=12, g(4)=29, g(5)=70, g(6)=169, g(7)=408, g(8)=985, g(9)=2378, g(10)=\\\\boxed{5741}</span>.`
        }
      ],
      amcRefs: [
        { year: 2004, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Tiling recurrence" },
        { year: 2007, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Recursive counting" },
        { year: 2011, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Coloring with restrictions" },
        { year: 2014, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Derangement application" },
        { year: 2016, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Bijection + counting" },
        { year: 2019, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Recurrence with coloring" },
        { year: 2022, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "No-consecutive-element subsets" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 20: Advanced Circle & Polygon Geometry
    // ═══════════════════════════════════════════════
    {
      id: "week20",
      week: 20,
      title: "Advanced Circle & Polygon Geometry",
      icon: "⭕",
      recap: `
        <h3>Power of a Point — Revisited</h3>
        <p>Power = <span class="math">PO^2 - r^2</span>.</p>
        <ul>
          <li>P outside: <span class="math">PA \\\\cdot PB = PT^2</span></li>
          <li>P inside: <span class="math">PA \\\\cdot PB</span> for any chord through P</li>
        </ul>
        <h3>Tangent Properties</h3>
        <ul>
          <li>Two tangent lengths from external point are equal</li>
          <li>Tangent ⊥ radius at tangency point</li>
        </ul>
        <h3>Regular Polygons</h3>
        <ul>
          <li>Interior angle: <span class="math">\\\\frac{(n-2) \\\\times 180°}{n}</span></li>
          <li>Regular hexagon area: <span class="math">\\\\frac{3\\\\sqrt{3}}{2}s^2</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w20p1", difficulty: 1,
          statement: `Two circles of radii 5 and 3 have centers 10 apart. How many common tangent lines do they have?`,
          answer: "4",
          solution: `<span class="math">d=10 > 5+3=8</span>: circles are external / non-intersecting. Answer: <span class="math">\\\\boxed{4}</span> common tangents.`
        },
        {
          id: "w20p2", difficulty: 1,
          statement: `A regular hexagon has side length 4. Find its area.`,
          answer: "24√3",
          solution: `Area = <span class="math">\\\\frac{3\\\\sqrt{3}}{2}(16) = \\\\boxed{24\\\\sqrt{3}}</span>.`
        },
        {
          id: "w20p3", difficulty: 1,
          statement: `Two concentric circles have radii 3 and 7. A chord of the larger circle is tangent to the smaller. Find the chord length.`,
          answer: "4√10",
          solution: `Distance from center to chord = 3. Half-chord = <span class="math">\\\\sqrt{49-9} = \\\\sqrt{40} = 2\\\\sqrt{10}</span>.<br>Chord = <span class="math">\\\\boxed{4\\\\sqrt{10}}</span>.`
        },
        {
          id: "w20p4", difficulty: 2,
          statement: `Circle ω has center O, radius 5. Point A outside with <span class="math">OA=13</span>. Tangent touches at T; secant hits at B,C with <span class="math">AB=4</span>. Find BC.`,
          answer: "32",
          solution: `<span class="math">AT^2 = 169-25=144, AT=12</span>. Power = 144.<br><span class="math">AB \\\\cdot AC = 4 \\\\cdot AC = 144 \\\\Rightarrow AC=36</span>. <span class="math">BC = 36-4 = \\\\boxed{32}</span>.`
        },
        {
          id: "w20p5", difficulty: 2,
          statement: `Two circles of radius 6 overlap such that each passes through the other's center. Find the area of the overlapping region.`,
          answer: "24π − 18√3",
          solution: `Centers distance = 6. Triangle O₁PO₂ is equilateral. Central angle = 120°.<br>One segment = <span class="math">12\\\\pi - 9\\\\sqrt{3}</span>. Overlap = <span class="math">2(12\\\\pi - 9\\\\sqrt{3}) = \\\\boxed{24\\\\pi - 18\\\\sqrt{3}}</span>.`
        },
        {
          id: "w20p6", difficulty: 2,
          statement: `A circle is inscribed in a right triangle with legs 6 and 8. Find the inscribed circle's radius.`,
          answer: "2",
          solution: `Hypotenuse = 10. Area = 24. <span class="math">s = 12</span>. <span class="math">r = 24/12 = \\\\boxed{2}</span>.`
        },
        {
          id: "w20p7", difficulty: 2,
          statement: `Three mutually tangent circles each have radius 1. Find the area of the curved triangular region enclosed between them.`,
          answer: "√3 − π/2",
          solution: `Centers form equilateral triangle side 2. Area = <span class="math">\\\\sqrt{3}</span>.<br>Three 60° sectors: <span class="math">3 \\\\times \\\\pi/6 = \\\\pi/2</span>.<br>Curved region = <span class="math">\\\\boxed{\\\\sqrt{3} - \\\\pi/2}</span>.`
        },
        {
          id: "w20p8", difficulty: 3,
          statement: `Two circles of radii 3 and 5 are externally tangent. Find the length of a common external tangent between the tangent points.`,
          answer: "2√15",
          solution: `Centers distance = 8. <span class="math">AB^2 = 8^2 - (5-3)^2 = 64-4 = 60</span>.<br><span class="math">AB = \\\\boxed{2\\\\sqrt{15}}</span>.`
        },
        {
          id: "w20p9", difficulty: 3,
          statement: `Circle ω₁ has center <span class="math">(0,0)</span> and radius 4. Circle ω₂ has center <span class="math">(6,0)</span> and radius 3. Find the length of their common chord.`,
          answer: "√455/6",
          solution: `Subtract equations: <span class="math">x = 43/12</span>. <span class="math">y^2 = 16 - (43/12)^2 = 455/144</span>.<br>Chord = <span class="math">2|y| = \\\\boxed{\\\\sqrt{455}/6 \\\\approx 3.55}</span>.`
        },
        {
          id: "w20p10", difficulty: 3,
          statement: `A square has side 2. Quarter-circles of radius 2 from each corner span the interior. Find the area inside ALL four quarter-circles.`,
          answer: "8π/3 − 2√3 − 4",
          solution: `By symmetry: <span class="math">A = 4 \\\\int_1^2 [\\\\sqrt{4-x^2}-1]\\\\,dx</span>.<br><span class="math">= 4[2\\\\pi/3 - \\\\sqrt{3}/2 - 1] = \\\\boxed{8\\\\pi/3 - 2\\\\sqrt{3} - 4}</span>.`
        }
      ],
      amcRefs: [
        { year: 2005, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Tangent circles and region areas" },
        { year: 2008, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Overlapping circle area" },
        { year: 2011, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Tangent line between circles" },
        { year: 2014, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Power of a point, complex config" },
        { year: 2016, contest: "AMC 10B", number: 20, difficulty: "Hard", topic: "Circle inscribed in polygon" },
        { year: 2019, contest: "AMC 10B", number: 20, difficulty: "Hard", topic: "Multiple tangent circles" },
        { year: 2022, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Radical axis / common chord" }
      ]
    }
  ]
});
