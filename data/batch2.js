// AMC 10 Problem Sets — Batch 2 (Weeks 6–10)
// Auto-parsed from AMC10_Problem_Sets_Batch2_Weeks6-10.md

window.AMC10_BATCHES = window.AMC10_BATCHES || [];

window.AMC10_BATCHES.push({
  batchId: 2,
  title: "Batch 2 — Weeks 6–10",
  weeks: [
    // ═══════════════════════════════════════════════
    // WEEK 6: Heron's Formula, Shoelace Formula & Area Techniques
    // ═══════════════════════════════════════════════
    {
      id: "week6",
      week: 6,
      title: "Heron's Formula, Shoelace & Area Techniques",
      icon: "📐",
      recap: `
        <h3>Heron's Formula</h3>
        <p>For a triangle with sides <span class="math">a, b, c</span>:</p>
        <ul>
          <li>Semi-perimeter: <span class="math">s = \\\\frac{a + b + c}{2}</span></li>
          <li>Area = <span class="math">\\\\sqrt{s(s-a)(s-b)(s-c)}</span></li>
        </ul>
        <h3>Shoelace Formula</h3>
        <p>For a polygon with vertices <span class="math">(x_1,y_1), (x_2,y_2), \\\\ldots, (x_n,y_n)</span>:</p>
        <p><span class="math">\\\\text{Area} = \\\\frac{1}{2}|\\\\sum(x_i y_{i+1} - x_{i+1} y_i)|</span></p>
        <h3>Area Ratio Techniques</h3>
        <ul>
          <li>Same height → area ratio = base ratio</li>
          <li>Same base → area ratio = height ratio</li>
          <li>Similar triangles with side ratio <span class="math">k</span> → area ratio <span class="math">k^2</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w6p1",
          difficulty: 1,
          statement: `Find the area of a triangle with sides 6, 8, 10.`,
          answer: "24",
          solution: `First check: <span class="math">6^2 + 8^2 = 36 + 64 = 100 = 10^2</span>. This is a right triangle!<br>Area <span class="math">= \\\\frac{1}{2} \\\\times 6 \\\\times 8 = \\\\boxed{24}</span>.<br>(Heron's check: <span class="math">s = 12</span>, Area <span class="math">= \\\\sqrt{12 \\\\times 6 \\\\times 4 \\\\times 2} = \\\\sqrt{576} = 24</span> ✓.)`
        },
        {
          id: "w6p2",
          difficulty: 1,
          statement: `Find the area of the triangle with vertices <span class="math">(0, 0), (6, 0), (3, 4)</span>.`,
          answer: "12",
          solution: `By Shoelace: Area <span class="math">= \\\\frac{1}{2}|0(0-4) + 6(4-0) + 3(0-0)| = \\\\frac{1}{2}|0 + 24 + 0| = \\\\boxed{12}</span>.<br>(Or: base = 6 along x-axis, height = 4. Area <span class="math">= \\\\frac{1}{2} \\\\times 6 \\\\times 4 = 12</span> ✓.)`
        },
        {
          id: "w6p3",
          difficulty: 1,
          statement: `In triangle ABC, D is on BC with <span class="math">BD = 3</span> and <span class="math">DC = 5</span>. What is the ratio <span class="math">\\\\frac{\\\\text{Area}(ABD)}{\\\\text{Area}(ABC)}</span>?`,
          answer: "3/8",
          solution: `Triangles ABD and ABC share the same height from A.<br>Ratio <span class="math">= \\\\frac{BD}{BC} = \\\\frac{3}{8} = \\\\boxed{\\\\frac{3}{8}}</span>.`
        },
        {
          id: "w6p4",
          difficulty: 2,
          statement: `Find the area of a triangle with sides 7, 8, 9.`,
          answer: "12√5",
          solution: `<span class="math">s = \\\\frac{7+8+9}{2} = 12</span>.<br>Area <span class="math">= \\\\sqrt{12 \\\\times 5 \\\\times 4 \\\\times 3} = \\\\sqrt{720} = \\\\sqrt{144 \\\\times 5} = \\\\boxed{12\\\\sqrt{5}}</span>.`
        },
        {
          id: "w6p5",
          difficulty: 2,
          statement: `Find the area of the quadrilateral with vertices <span class="math">(0,0), (5,0), (7,4), (2,6)</span> listed in order.`,
          answer: "27",
          solution: `Shoelace:<br>Forward sum: <span class="math">0 \\\\times 0 + 5 \\\\times 4 + 7 \\\\times 6 + 2 \\\\times 0 = 0+20+42+0 = 62</span>.<br>Backward sum: <span class="math">0 \\\\times 5 + 0 \\\\times 7 + 4 \\\\times 2 + 6 \\\\times 0 = 0+0+8+0 = 8</span>.<br>Area <span class="math">= \\\\frac{1}{2}|62-8| = \\\\frac{1}{2} \\\\times 54 = \\\\boxed{27}</span>.`
        },
        {
          id: "w6p6",
          difficulty: 2,
          statement: `In triangle ABC, point D is on AB such that <span class="math">AD/DB = 1/3</span>, and point E is on AC such that <span class="math">AE/EC = 1/2</span>. Find the ratio <span class="math">\\\\frac{\\\\text{Area}(ADE)}{\\\\text{Area}(ABC)}</span>.`,
          answer: "1/12",
          solution: `<span class="math">\\\\frac{\\\\text{Area}(ADE)}{\\\\text{Area}(ABC)} = \\\\frac{AD}{AB} \\\\times \\\\frac{AE}{AC} = \\\\frac{1}{4} \\\\times \\\\frac{1}{3} = \\\\boxed{\\\\frac{1}{12}}</span>.`
        },
        {
          id: "w6p7",
          difficulty: 2,
          statement: `An equilateral triangle has side length <span class="math">s</span>. A point inside it has distances 3, 4, and 5 to the three sides. Find <span class="math">s</span> and the area.`,
          answer: "48√3",
          solution: `For any point inside an equilateral triangle, the sum of distances to the three sides equals the height <span class="math">h = \\\\frac{s\\\\sqrt{3}}{2}</span>.<br>Sum of distances: <span class="math">3+4+5 = 12 = \\\\frac{s\\\\sqrt{3}}{2}</span>. So <span class="math">s = \\\\frac{24}{\\\\sqrt{3}} = 8\\\\sqrt{3}</span>.<br>Area <span class="math">= \\\\frac{\\\\sqrt{3}}{4}(8\\\\sqrt{3})^2 = \\\\frac{\\\\sqrt{3}}{4} \\\\times 192 = \\\\boxed{48\\\\sqrt{3}}</span>.`
        },
        {
          id: "w6p8",
          difficulty: 3,
          statement: `Triangle ABC has vertices <span class="math">A=(1,2), B=(5,1), C=(3,7)</span>. Find the area of the triangle, and then find the length of the altitude from C to side AB.`,
          answer: "22√17/17",
          solution: `Shoelace: Area <span class="math">= \\\\frac{1}{2}|1(1-7)+5(7-2)+3(2-1)| = \\\\frac{1}{2}|-6+25+3| = \\\\frac{1}{2} \\\\times 22 = 11</span>.<br>Length of AB: <span class="math">AB = \\\\sqrt{(5-1)^2+(1-2)^2} = \\\\sqrt{17}</span>.<br>Area <span class="math">= \\\\frac{1}{2} \\\\times AB \\\\times h \\\\Rightarrow 11 = \\\\frac{1}{2}\\\\sqrt{17} \\\\cdot h \\\\Rightarrow h = \\\\frac{22}{\\\\sqrt{17}} = \\\\boxed{\\\\frac{22\\\\sqrt{17}}{17}}</span>.`
        },
        {
          id: "w6p9",
          difficulty: 3,
          statement: `Find the area of a triangle with sides 13, 14, 15.`,
          answer: "84",
          solution: `<span class="math">s = \\\\frac{13+14+15}{2} = 21</span>.<br>Area <span class="math">= \\\\sqrt{21 \\\\times 8 \\\\times 7 \\\\times 6} = \\\\sqrt{7056} = \\\\boxed{84}</span>.<br>(Verification: <span class="math">84^2 = 7056</span> ✓.)`
        },
        {
          id: "w6p10",
          difficulty: 3,
          statement: `In rectangle ABCD, <span class="math">AB = 12</span> and <span class="math">BC = 8</span>. Point E is the midpoint of BC, and point F is on CD with <span class="math">CF = 3</span>. Find the area of triangle AEF.`,
          answer: "30",
          solution: `Set coordinates: <span class="math">A=(0,0), B=(12,0), C=(12,8), D=(0,8)</span>.<br><span class="math">E =</span> midpoint of BC <span class="math">= (12,4)</span>. <span class="math">F = (9,8)</span>.<br>Shoelace for triangle AEF: <span class="math">A=(0,0), E=(12,4), F=(9,8)</span>:<br>Area <span class="math">= \\\\frac{1}{2}|0(4-8)+12(8-0)+9(0-4)| = \\\\frac{1}{2}|0+96-36| = \\\\frac{1}{2} \\\\times 60 = \\\\boxed{30}</span>.`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10B", number: 14, difficulty: "Medium", topic: "Area using coordinates" },
        { year: 2007, contest: "AMC 10A", number: 16, difficulty: "Medium", topic: "Heron's formula application" },
        { year: 2010, contest: "AMC 10A", number: 15, difficulty: "Medium", topic: "Area ratio with shared vertex" },
        { year: 2012, contest: "AMC 10B", number: 17, difficulty: "Medium-Hard", topic: "Shoelace on quadrilateral" },
        { year: 2015, contest: "AMC 10B", number: 16, difficulty: "Hard", topic: "Area subtraction with overlapping regions" },
        { year: 2017, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Area ratio in triangle with cevians" },
        { year: 2019, contest: "AMC 10B", number: 16, difficulty: "Hard", topic: "Shaded area computation" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 7: Floor/Ceiling Functions & Absolute Value
    // ═══════════════════════════════════════════════
    {
      id: "week7",
      week: 7,
      title: "Floor/Ceiling Functions & Absolute Value",
      icon: "⌊⌋",
      recap: `
        <h3>Floor & Ceiling Functions</h3>
        <ul>
          <li><span class="math">\\\\lfloor x \\\\rfloor</span> = greatest integer ≤ x</li>
          <li><span class="math">\\\\lceil x \\\\rceil</span> = smallest integer ≥ x</li>
          <li>Fractional part: <span class="math">\\\\{x\\\\} = x - \\\\lfloor x \\\\rfloor</span>, and <span class="math">0 \\\\le \\\\{x\\\\} < 1</span></li>
          <li>Number of positive integers <span class="math">n \\\\le N</span> divisible by <span class="math">d</span> is <span class="math">\\\\lfloor N/d \\\\rfloor</span></li>
        </ul>
        <h3>Absolute Value</h3>
        <ul>
          <li><span class="math">|a - b|</span> = distance between a and b</li>
          <li><span class="math">|\\\\text{expr}| = k \\\\Rightarrow</span> expr = k or expr = −k</li>
          <li><span class="math">|\\\\text{expr}| < k \\\\Rightarrow -k < \\\\text{expr} < k</span></li>
          <li><span class="math">|\\\\text{expr}| > k \\\\Rightarrow</span> expr > k or expr < −k</li>
        </ul>
      `,
      problems: [
        {
          id: "w7p1",
          difficulty: 1,
          statement: `Compute <span class="math">\\\\lfloor 7.9 \\\\rfloor + \\\\lceil 7.9 \\\\rceil</span>.`,
          answer: "15",
          solution: `<span class="math">\\\\lfloor 7.9 \\\\rfloor = 7</span>, <span class="math">\\\\lceil 7.9 \\\\rceil = 8</span>. Sum = <span class="math">\\\\boxed{15}</span>.`
        },
        {
          id: "w7p2",
          difficulty: 1,
          statement: `How many multiples of 6 are there between 1 and 200 (inclusive)?`,
          answer: "33",
          solution: `<span class="math">\\\\lfloor 200/6 \\\\rfloor = 33</span> (since <span class="math">6 \\\\times 33 = 198 \\\\le 200</span> and <span class="math">6 \\\\times 34 = 204 > 200</span>). Answer: <span class="math">\\\\boxed{33}</span>.`
        },
        {
          id: "w7p3",
          difficulty: 1,
          statement: `Solve <span class="math">|x - 3| = 7</span>.`,
          answer: "x = 10 or x = −4",
          solution: `<span class="math">x - 3 = 7 \\\\Rightarrow x = 10</span>, or <span class="math">x - 3 = -7 \\\\Rightarrow x = -4</span>.<br>Solutions: <span class="math">\\\\boxed{x = 10 \\\\text{ or } x = -4}</span>.`
        },
        {
          id: "w7p4",
          difficulty: 2,
          statement: `Compute <span class="math">\\\\lfloor\\\\sqrt{50}\\\\rfloor + \\\\lfloor\\\\sqrt{100}\\\\rfloor + \\\\lfloor\\\\sqrt{150}\\\\rfloor</span>.`,
          answer: "29",
          solution: `<span class="math">\\\\sqrt{50} \\\\approx 7.07 \\\\Rightarrow \\\\lfloor\\\\sqrt{50}\\\\rfloor = 7</span>. <span class="math">\\\\sqrt{100} = 10</span>. <span class="math">\\\\sqrt{150} \\\\approx 12.25 \\\\Rightarrow \\\\lfloor\\\\sqrt{150}\\\\rfloor = 12</span>.<br>Sum = <span class="math">7 + 10 + 12 = \\\\boxed{29}</span>.`
        },
        {
          id: "w7p5",
          difficulty: 2,
          statement: `How many integers satisfy <span class="math">|2x - 7| < 10</span>?`,
          answer: "10",
          solution: `<span class="math">-10 < 2x - 7 < 10 \\\\Rightarrow -3 < 2x < 17 \\\\Rightarrow -1.5 < x < 8.5</span>.<br>Integers: <span class="math">-1, 0, 1, 2, 3, 4, 5, 6, 7, 8</span>. That's <span class="math">\\\\boxed{10}</span> integers.`
        },
        {
          id: "w7p6",
          difficulty: 2,
          statement: `Find the sum: <span class="math">\\\\lfloor 1.5 \\\\rfloor + \\\\lfloor 2.5 \\\\rfloor + \\\\lfloor 3.5 \\\\rfloor + \\\\cdots + \\\\lfloor 99.5 \\\\rfloor</span>.`,
          answer: "4950",
          solution: `<span class="math">\\\\lfloor n + 0.5 \\\\rfloor = n</span> for all positive integers <span class="math">n</span>. So the sum <span class="math">= 1 + 2 + 3 + \\\\cdots + 99 = \\\\frac{99 \\\\times 100}{2} = \\\\boxed{4950}</span>.`
        },
        {
          id: "w7p7",
          difficulty: 2,
          statement: `For how many real values of <span class="math">x</span> does <span class="math">|x^2 - 6x + 5| = 3</span>?`,
          answer: "4",
          solution: `<span class="math">x^2 - 6x + 5 = (x-1)(x-5)</span>.<br>Case 1: <span class="math">x^2 - 6x + 5 = 3 \\\\Rightarrow x^2 - 6x + 2 = 0</span>. Discriminant = 28 > 0: two real solutions.<br>Case 2: <span class="math">x^2 - 6x + 5 = -3 \\\\Rightarrow x^2 - 6x + 8 = 0 \\\\Rightarrow (x-2)(x-4) = 0</span>: two solutions.<br>Total: <span class="math">\\\\boxed{4}</span> values.`
        },
        {
          id: "w7p8",
          difficulty: 3,
          statement: `Find the value of <span class="math">\\\\lfloor\\\\sqrt{1}\\\\rfloor + \\\\lfloor\\\\sqrt{2}\\\\rfloor + \\\\lfloor\\\\sqrt{3}\\\\rfloor + \\\\cdots + \\\\lfloor\\\\sqrt{50}\\\\rfloor</span>.`,
          answer: "217",
          solution: `<span class="math">\\\\lfloor\\\\sqrt{n}\\\\rfloor = k</span> when <span class="math">k^2 \\\\le n < (k+1)^2</span>.<br>k=1: 3 terms, k=2: 5 terms, k=3: 7 terms, k=4: 9 terms, k=5: 11 terms, k=6: 13 terms, k=7: 2 terms (49, 50).<br>Sum <span class="math">= 1(3)+2(5)+3(7)+4(9)+5(11)+6(13)+7(2) = 3+10+21+36+55+78+14 = \\\\boxed{217}</span>.`
        },
        {
          id: "w7p9",
          difficulty: 3,
          statement: `Find the number of integers <span class="math">x</span> in the range <span class="math">1 \\\\le x \\\\le 100</span> such that <span class="math">\\\\lfloor x/3 \\\\rfloor + \\\\lfloor x/5 \\\\rfloor</span> is even.`,
          answer: "52",
          solution: `The parity pattern has period <span class="math">\\\\text{lcm}(6,10) = 30</span>. Checking <span class="math">x = 1</span> to <span class="math">30</span>: 16 values give an even sum.<br><span class="math">100 = 3 \\\\times 30 + 10</span>. Three full periods: <span class="math">3 \\\\times 16 = 48</span>.<br>Remaining <span class="math">x = 91</span>–<span class="math">100</span> (same parity pattern as <span class="math">x = 1</span>–<span class="math">10</span>): 4 values are even.<br>Total: <span class="math">48 + 4 = \\\\boxed{52}</span>.`
        },
        {
          id: "w7p10",
          difficulty: 3,
          statement: `Find the sum of all real solutions to <span class="math">|x - 1| + |x - 5| = 6</span>.`,
          answer: "6",
          solution: `Case 1 (<span class="math">x < 1</span>): <span class="math">(1-x)+(5-x)=6 \\\\Rightarrow 6-2x=6 \\\\Rightarrow x=0</span>. Check: <span class="math">0 < 1</span> ✓.<br>Case 2 (<span class="math">1 \\\\le x \\\\le 5</span>): <span class="math">(x-1)+(5-x)=6 \\\\Rightarrow 4=6</span>. False.<br>Case 3 (<span class="math">x > 5</span>): <span class="math">(x-1)+(x-5)=6 \\\\Rightarrow 2x-6=6 \\\\Rightarrow x=6</span>. Check: <span class="math">6 > 5</span> ✓.<br>Sum = <span class="math">0 + 6 = \\\\boxed{6}</span>.`
        }
      ],
      amcRefs: [
        { year: 2005, contest: "AMC 10A", number: 12, difficulty: "Medium", topic: "Floor function counting" },
        { year: 2008, contest: "AMC 10B", number: 14, difficulty: "Medium", topic: "Absolute value equation" },
        { year: 2011, contest: "AMC 10A", number: 15, difficulty: "Medium-Hard", topic: "Sum of floor values" },
        { year: 2014, contest: "AMC 10B", number: 16, difficulty: "Medium-Hard", topic: "Floor of square root sum" },
        { year: 2016, contest: "AMC 10A", number: 15, difficulty: "Hard", topic: "Absolute value with quadratics" },
        { year: 2017, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Floor function and counting" },
        { year: 2022, contest: "AMC 10B", number: 14, difficulty: "Hard", topic: "Floor function with division" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 8: Simon's Favorite Factoring Trick & Logarithms
    // ═══════════════════════════════════════════════
    {
      id: "week8",
      week: 8,
      title: "Simon's Favorite Factoring Trick & Logarithms",
      icon: "🧩",
      recap: `
        <h3>SFFT (Simon's Favorite Factoring Trick)</h3>
        <p>When you see <span class="math">xy + ax + by + c = 0</span>, rearrange to factor:</p>
        <p><span class="math">(x+b)(y+a) = ab - c</span></p>
        <h3>Logarithms</h3>
        <p><span class="math">\\\\log_b(x) = y</span> means <span class="math">b^y = x</span>.</p>
        <ul>
          <li><span class="math">\\\\log_b(xy) = \\\\log_b(x) + \\\\log_b(y)</span></li>
          <li><span class="math">\\\\log_b(x/y) = \\\\log_b(x) - \\\\log_b(y)</span></li>
          <li><span class="math">\\\\log_b(x^n) = n \\\\cdot \\\\log_b(x)</span></li>
          <li>Change of base: <span class="math">\\\\log_b(x) = \\\\frac{\\\\log(x)}{\\\\log(b)}</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w8p1",
          difficulty: 1,
          statement: `Find all pairs of positive integers <span class="math">(x, y)</span> with <span class="math">xy + x + y = 11</span>.`,
          answer: "(1,5), (2,3), (3,2), (5,1)",
          solution: `<span class="math">xy + x + y + 1 = 12 \\\\Rightarrow (x+1)(y+1) = 12</span>.<br>Factor pairs of 12 with both ≥ 2: (2,6), (3,4), (4,3), (6,2).<br>Solutions: <span class="math">\\\\boxed{(1,5), (2,3), (3,2), (5,1)}</span>.`
        },
        {
          id: "w8p2",
          difficulty: 1,
          statement: `Simplify: <span class="math">\\\\log_2(8) + \\\\log_2(4)</span>.`,
          answer: "5",
          solution: `<span class="math">\\\\log_2(8) = 3</span>, <span class="math">\\\\log_2(4) = 2</span>. Sum = <span class="math">\\\\boxed{5}</span>.<br>(Or: <span class="math">\\\\log_2(8 \\\\times 4) = \\\\log_2(32) = 5</span>.)`
        },
        {
          id: "w8p3",
          difficulty: 1,
          statement: `If <span class="math">\\\\log_3(x) = 4</span>, find <span class="math">x</span>.`,
          answer: "81",
          solution: `<span class="math">x = 3^4 = \\\\boxed{81}</span>.`
        },
        {
          id: "w8p4",
          difficulty: 2,
          statement: `How many ordered pairs of positive integers <span class="math">(x, y)</span> satisfy <span class="math">\\\\frac{1}{x} + \\\\frac{1}{y} = \\\\frac{1}{12}</span>?`,
          answer: "15",
          solution: `Multiply by <span class="math">12xy</span>: <span class="math">12y + 12x = xy</span>.<br>SFFT: <span class="math">(x-12)(y-12) = 144</span>.<br><span class="math">144 = 2^4 \\\\times 3^2</span>. Number of positive divisors = <span class="math">5 \\\\times 3 = 15</span>.<br>Each gives a valid pair. Answer: <span class="math">\\\\boxed{15}</span> ordered pairs.`
        },
        {
          id: "w8p5",
          difficulty: 2,
          statement: `Solve: <span class="math">\\\\log_2(x-1) + \\\\log_2(x+1) = 3</span>.`,
          answer: "3",
          solution: `<span class="math">\\\\log_2[(x-1)(x+1)] = 3 \\\\Rightarrow x^2 - 1 = 8 \\\\Rightarrow x^2 = 9 \\\\Rightarrow x = \\\\pm 3</span>.<br>Domain: <span class="math">x > 1</span>. Only <span class="math">x = \\\\boxed{3}</span> works.`
        },
        {
          id: "w8p6",
          difficulty: 2,
          statement: `Find all pairs of positive integers <span class="math">(a, b)</span> with <span class="math">ab - 3a - 5b = -4</span>.`,
          answer: "(6, 14) and (16, 4)",
          solution: `<span class="math">ab - 3a - 5b + 15 = 11 \\\\Rightarrow (a-5)(b-3) = 11</span>.<br>11 is prime. Positive solutions: <span class="math">(1,11) \\\\Rightarrow a=6, b=14</span>; <span class="math">(11,1) \\\\Rightarrow a=16, b=4</span>.<br>Answer: <span class="math">\\\\boxed{(6,14) \\\\text{ and } (16,4)}</span>.`
        },
        {
          id: "w8p7",
          difficulty: 2,
          statement: `If <span class="math">\\\\log_{10}(2) = 0.301</span> and <span class="math">\\\\log_{10}(3) = 0.477</span>, how many digits does <span class="math">6^{20}</span> have?`,
          answer: "16",
          solution: `Number of digits = <span class="math">\\\\lfloor \\\\log_{10}(N) \\\\rfloor + 1</span>.<br><span class="math">\\\\log_{10}(6^{20}) = 20 \\\\times \\\\log_{10}(6) = 20 \\\\times 0.778 = 15.56</span>.<br>Digits = <span class="math">\\\\lfloor 15.56 \\\\rfloor + 1 = 15 + 1 = \\\\boxed{16}</span>.`
        },
        {
          id: "w8p8",
          difficulty: 3,
          statement: `How many pairs of positive integers <span class="math">(m, n)</span> satisfy <span class="math">mn - 4m - 4n = 0</span>?`,
          answer: "5",
          solution: `<span class="math">mn - 4m - 4n + 16 = 16 \\\\Rightarrow (m-4)(n-4) = 16</span>.<br>Need positive integers, so both factors ≥ −3. Valid factor pairs of 16: (1,16), (2,8), (4,4), (8,2), (16,1).<br>Giving: (5,20), (6,12), (8,8), (12,6), (20,5).<br>Answer: <span class="math">\\\\boxed{5}</span> pairs.`
        },
        {
          id: "w8p9",
          difficulty: 3,
          statement: `Find the value of <span class="math">\\\\log_2(\\\\log_2(\\\\log_2(2^{2^{2^2}})))</span>.`,
          answer: "2",
          solution: `<span class="math">2^2 = 4</span>. <span class="math">2^4 = 16</span>. <span class="math">2^{16} = 65536</span>.<br><span class="math">\\\\log_2(65536) = 16</span>. <span class="math">\\\\log_2(16) = 4</span>. <span class="math">\\\\log_2(4) = \\\\boxed{2}</span>.`
        },
        {
          id: "w8p10",
          difficulty: 3,
          statement: `How many ordered pairs of positive integers <span class="math">(x, y)</span> satisfy <span class="math">xy - 6x - 6y + 25 = 0</span>?`,
          answer: "2",
          solution: `<span class="math">xy - 6x - 6y + 36 = 11 \\\\Rightarrow (x-6)(y-6) = 11</span>.<br>11 is prime. Factor pairs: <span class="math">(1,11)</span> and <span class="math">(11,1)</span>.<br><span class="math">(1,11) \\\\Rightarrow x=7, y=17</span> ✓. <span class="math">(11,1) \\\\Rightarrow x=17, y=7</span> ✓.<br>Answer: <span class="math">\\\\boxed{2}</span> ordered pairs.`
        }
      ],
      amcRefs: [
        { year: 2002, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Vieta's + SFFT-style thinking" },
        { year: 2006, contest: "AMC 10B", number: 15, difficulty: "Medium", topic: "Factoring trick with integers" },
        { year: 2009, contest: "AMC 10A", number: 16, difficulty: "Medium-Hard", topic: "SFFT for Diophantine equation" },
        { year: 2012, contest: "AMC 10A", number: 16, difficulty: "Medium-Hard", topic: "Logarithm properties" },
        { year: 2015, contest: "AMC 10A", number: 12, difficulty: "Medium", topic: "Basic logarithm computation" },
        { year: 2018, contest: "AMC 10B", number: 15, difficulty: "Hard", topic: "SFFT with counting solutions" },
        { year: 2023, contest: "AMC 10B", number: 14, difficulty: "Hard", topic: "Nested logarithm" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 9: Divisor Formulas, Base Conversions & GCD/LCM
    // ═══════════════════════════════════════════════
    {
      id: "week9",
      week: 9,
      title: "Divisor Formulas, Base Conversions & GCD/LCM",
      icon: "🔢",
      recap: `
        <h3>Divisor Formulas</h3>
        <p>If <span class="math">n = p_1^{a_1} \\\\times p_2^{a_2} \\\\times \\\\cdots</span>, then:</p>
        <ul>
          <li>Number of divisors: <span class="math">\\\\tau(n) = (a_1+1)(a_2+1)\\\\cdots</span></li>
          <li><span class="math">n</span> is a perfect square ⟺ all <span class="math">a_i</span> are even ⟺ <span class="math">\\\\tau(n)</span> is odd</li>
        </ul>
        <h3>Base Conversions</h3>
        <p><span class="math">(d_n d_{n-1} \\\\ldots d_0)_b = d_n b^n + d_{n-1} b^{n-1} + \\\\cdots + d_0</span></p>
        <h3>GCD/LCM</h3>
        <ul>
          <li><span class="math">\\\\gcd(a,b) \\\\times \\\\text{lcm}(a,b) = a \\\\times b</span></li>
          <li>Euclidean algorithm: <span class="math">\\\\gcd(a,b) = \\\\gcd(b, a \\\\bmod b)</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w9p1",
          difficulty: 1,
          statement: `How many positive divisors does 72 have?`,
          answer: "12",
          solution: `<span class="math">72 = 2^3 \\\\times 3^2</span>. <span class="math">\\\\tau(72) = (3+1)(2+1) = 4 \\\\times 3 = \\\\boxed{12}</span>.`
        },
        {
          id: "w9p2",
          difficulty: 1,
          statement: `Convert 53 to base 2.`,
          answer: "110101₂",
          solution: `<span class="math">53 = 32+16+4+1 = 2^5+2^4+2^2+2^0</span>. In base 2: <span class="math">\\\\boxed{110101_2}</span>.<br>(Check: 32+16+4+1 = 53 ✓.)`
        },
        {
          id: "w9p3",
          difficulty: 1,
          statement: `Find <span class="math">\\\\gcd(48, 180)</span> and <span class="math">\\\\text{lcm}(48, 180)</span>.`,
          answer: "gcd = 12, lcm = 720",
          solution: `<span class="math">48 = 2^4 \\\\times 3</span>, <span class="math">180 = 2^2 \\\\times 3^2 \\\\times 5</span>.<br>gcd = <span class="math">2^2 \\\\times 3 = 12</span>. lcm = <span class="math">2^4 \\\\times 3^2 \\\\times 5 = 720</span>.<br>Check: <span class="math">12 \\\\times 720 = 8640 = 48 \\\\times 180</span> ✓.`
        },
        {
          id: "w9p4",
          difficulty: 2,
          statement: `How many perfect square divisors does 360 have?`,
          answer: "4",
          solution: `<span class="math">360 = 2^3 \\\\times 3^2 \\\\times 5^1</span>.<br>For a divisor to be a perfect square, each exponent must be even.<br><span class="math">2^{0,2}</span> → 2 choices. <span class="math">3^{0,2}</span> → 2 choices. <span class="math">5^{0}</span> → 1 choice.<br>Total = <span class="math">2 \\\\times 2 \\\\times 1 = \\\\boxed{4}</span>. (They are: 1, 4, 9, 36.)`
        },
        {
          id: "w9p5",
          difficulty: 2,
          statement: `What is <span class="math">1A3_{16}</span> (a number in base 16) in base 10?`,
          answer: "419",
          solution: `<span class="math">1 \\\\times 16^2 + 10 \\\\times 16 + 3 = 256 + 160 + 3 = \\\\boxed{419}</span>.`
        },
        {
          id: "w9p6",
          difficulty: 2,
          statement: `For how many positive integers <span class="math">n \\\\le 100</span> is <span class="math">\\\\tau(n)</span> odd?`,
          answer: "10",
          solution: `<span class="math">\\\\tau(n)</span> is odd ⟺ <span class="math">n</span> is a perfect square. Perfect squares <span class="math">\\\\le 100</span>: <span class="math">1^2, 2^2, \\\\ldots, 10^2</span>. Answer: <span class="math">\\\\boxed{10}</span>.`
        },
        {
          id: "w9p7",
          difficulty: 2,
          statement: `If <span class="math">\\\\gcd(a,b) = 15</span> and <span class="math">\\\\text{lcm}(a,b) = 630</span>, how many possible ordered pairs <span class="math">(a,b)</span> are there with <span class="math">a \\\\le b</span>?`,
          answer: "4",
          solution: `Write <span class="math">a = 15m, b = 15n</span> with <span class="math">\\\\gcd(m,n)=1</span> and <span class="math">\\\\text{lcm}(m,n) = 42</span>.<br><span class="math">42 = 2 \\\\times 3 \\\\times 7</span>. Each prime goes entirely to <span class="math">m</span> or <span class="math">n</span>: <span class="math">2^3 = 8</span> ordered pairs. All have <span class="math">m \\\\ne n</span>.<br>With <span class="math">m \\\\le n</span>: <span class="math">8/2 = \\\\boxed{4}</span>.<br>(The pairs: (1,42), (2,21), (3,14), (6,7).)`
        },
        {
          id: "w9p8",
          difficulty: 3,
          statement: `How many divisors of <span class="math">10!</span> are perfect squares?`,
          answer: "30",
          solution: `<span class="math">10! = 2^8 \\\\times 3^4 \\\\times 5^2 \\\\times 7^1</span>.<br>Even exponents only:<br><span class="math">2^{0,2,4,6,8}</span> → 5 choices. <span class="math">3^{0,2,4}</span> → 3. <span class="math">5^{0,2}</span> → 2. <span class="math">7^{0}</span> → 1.<br>Total = <span class="math">5 \\\\times 3 \\\\times 2 \\\\times 1 = \\\\boxed{30}</span>.`
        },
        {
          id: "w9p9",
          difficulty: 3,
          statement: `Find the smallest positive integer <span class="math">n</span> such that <span class="math">n</span> has exactly 12 divisors.`,
          answer: "60",
          solution: `<span class="math">\\\\tau(n) = 12</span>. Assign largest exponents to smallest primes:<br><span class="math">p^{11} \\\\to 2^{11} = 2048</span>. <span class="math">p^5 q \\\\to 2^5 \\\\times 3 = 96</span>. <span class="math">p^3 q^2 \\\\to 2^3 \\\\times 3^2 = 72</span>. <span class="math">p^2 qr \\\\to 2^2 \\\\times 3 \\\\times 5 = 60</span>.<br>Smallest is <span class="math">\\\\boxed{60}</span>.<br>Check: <span class="math">60 = 2^2 \\\\times 3 \\\\times 5</span>. <span class="math">\\\\tau(60) = 3 \\\\times 2 \\\\times 2 = 12</span> ✓.`
        },
        {
          id: "w9p10",
          difficulty: 3,
          statement: `A number <span class="math">N</span> in base 7 is written as <span class="math">3524_7</span>. If we write <span class="math">N</span> in base 5, what is the sum of its digits?`,
          answer: "8",
          solution: `Convert to base 10: <span class="math">N = 3(343)+5(49)+2(7)+4 = 1029+245+14+4 = 1292</span>.<br>Convert 1292 to base 5: <span class="math">1292 = 20132_5</span>.<br>Check: <span class="math">2(625)+0(125)+1(25)+3(5)+2 = 1292</span> ✓.<br>Digit sum: <span class="math">2+0+1+3+2 = \\\\boxed{8}</span>.`
        }
      ],
      amcRefs: [
        { year: 2004, contest: "AMC 10A", number: 13, difficulty: "Medium", topic: "Counting divisors" },
        { year: 2006, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Divisor formulas with constraints" },
        { year: 2008, contest: "AMC 10B", number: 16, difficulty: "Medium", topic: "Base conversion" },
        { year: 2013, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "GCD/LCM relationship" },
        { year: 2015, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Divisors of factorials" },
        { year: 2017, contest: "AMC 10A", number: 15, difficulty: "Hard", topic: "Number with specific divisor count" },
        { year: 2019, contest: "AMC 10B", number: 15, difficulty: "Hard", topic: "GCD/LCM with variables" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 10: Geometric Probability & Expected Value
    // ═══════════════════════════════════════════════
    {
      id: "week10",
      week: 10,
      title: "Geometric Probability & Expected Value",
      icon: "🎲",
      recap: `
        <h3>Geometric Probability</h3>
        <p>When the sample space is continuous: P = favorable measure / total measure.</p>
        <ul>
          <li>Random point in a region: P = (favorable area) / (total area)</li>
          <li>Two random variables: plot on coordinate plane</li>
        </ul>
        <h3>Expected Value</h3>
        <p><span class="math">E(X) = \\\\sum [\\\\text{value} \\\\times P(\\\\text{value})]</span></p>
        <p><strong>Linearity of Expectation:</strong> <span class="math">E(X+Y) = E(X) + E(Y)</span>, ALWAYS.</p>
        <p><strong>Indicator variable trick:</strong> <span class="math">E(\\\\text{count}) = \\\\sum P(\\\\text{event}_i)</span>.</p>
      `,
      problems: [
        {
          id: "w10p1",
          difficulty: 1,
          statement: `A point is chosen randomly on a number line between 0 and 10. What is the probability it's between 3 and 7?`,
          answer: "2/5",
          solution: `P = length of [3,7] / length of [0,10] = <span class="math">4/10 = \\\\boxed{2/5}</span>.`
        },
        {
          id: "w10p2",
          difficulty: 1,
          statement: `You roll a fair 6-sided die. What is the expected value of the result?`,
          answer: "3.5",
          solution: `<span class="math">E = \\\\frac{1+2+3+4+5+6}{6} = \\\\frac{21}{6} = \\\\boxed{7/2 = 3.5}</span>.`
        },
        {
          id: "w10p3",
          difficulty: 1,
          statement: `A point is chosen randomly inside a circle of radius 6. What is the probability it's within 2 units of the center?`,
          answer: "1/9",
          solution: `<span class="math">P = \\\\frac{\\\\pi(2^2)}{\\\\pi(6^2)} = \\\\frac{4}{36} = \\\\boxed{1/9}</span>.`
        },
        {
          id: "w10p4",
          difficulty: 2,
          statement: `A stick of length 12 is broken at a random point. What is the probability both pieces have length greater than 3?`,
          answer: "1/2",
          solution: `Let the break point be <span class="math">x</span>, uniform on [0,12]. Both pieces > 3 means <span class="math">3 < x < 9</span>.<br>P = <span class="math">6/12 = \\\\boxed{1/2}</span>.`
        },
        {
          id: "w10p5",
          difficulty: 2,
          statement: `You flip a fair coin repeatedly until you get heads. What is the expected number of flips?`,
          answer: "2",
          solution: `This is a geometric distribution with <span class="math">p = 1/2</span>.<br><span class="math">E = 1/p = 1/(1/2) = \\\\boxed{2}</span>.`
        },
        {
          id: "w10p6",
          difficulty: 2,
          statement: `A point <span class="math">(x, y)</span> is chosen uniformly at random from the unit square <span class="math">[0,1] \\\\times [0,1]</span>. What is the probability that <span class="math">x + y < 1</span>?`,
          answer: "1/2",
          solution: `The region <span class="math">x + y < 1</span> is a right triangle with area = 1/2. Total area = 1.<br>P = <span class="math">\\\\boxed{1/2}</span>.`
        },
        {
          id: "w10p7",
          difficulty: 2,
          statement: `There are 5 people in a line. Each person independently chooses to wear a red or blue shirt (50/50). What is the expected number of adjacent pairs wearing the same color?`,
          answer: "2",
          solution: `There are 4 adjacent pairs. For each pair, P(same color) = <span class="math">1/4 + 1/4 = 1/2</span>.<br>By linearity of expectation: <span class="math">E = 4 \\\\times 1/2 = \\\\boxed{2}</span>.`
        },
        {
          id: "w10p8",
          difficulty: 3,
          statement: `Real numbers <span class="math">x</span> and <span class="math">y</span> are chosen uniformly at random from <span class="math">[0, 4]</span>. What is the probability that <span class="math">|x - y| \\\\le 1</span>?`,
          answer: "7/16",
          solution: `Total area = <span class="math">4 \\\\times 4 = 16</span>.<br>The two corner triangles outside the band have legs = 3, each with area 9/2.<br>Favorable area = <span class="math">16 - 9/2 - 9/2 = 16 - 9 = 7</span>.<br>P = <span class="math">\\\\boxed{7/16}</span>.`
        },
        {
          id: "w10p9",
          difficulty: 3,
          statement: `Two real numbers are chosen independently and uniformly from <span class="math">[0, 1]</span>. What is the probability that their product is less than <span class="math">1/2</span>?`,
          answer: "(1 + ln 2)/2",
          solution: `Favorable: <span class="math">xy < 1/2</span>.<br>For <span class="math">0 < x \\\\le 1/2</span>: all <span class="math">y \\\\in [0,1]</span> work. For <span class="math">1/2 < x \\\\le 1</span>: <span class="math">y < 1/(2x)</span>.<br>Area = <span class="math">\\\\frac{1}{2} + \\\\int_{1/2}^{1} \\\\frac{1}{2x}\\\\,dx = \\\\frac{1}{2} + \\\\frac{\\\\ln 2}{2} = \\\\boxed{\\\\frac{1 + \\\\ln 2}{2}} \\\\approx 0.847</span>.`
        },
        {
          id: "w10p10",
          difficulty: 3,
          statement: `A bag contains 8 red marbles and 4 blue marbles. Marbles are drawn one at a time without replacement. What is the expected number of red marbles drawn before the first blue marble?`,
          answer: "8/5",
          solution: `The 4 blue marbles divide the sequence into 5 sections. By symmetry, the 8 red marbles are equally distributed among these 5 sections in expectation.<br>Expected reds before first blue = <span class="math">8/5 = \\\\boxed{8/5 = 1.6}</span>.`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10A", number: 15, difficulty: "Medium", topic: "Geometric probability on number line" },
        { year: 2006, contest: "AMC 10A", number: 16, difficulty: "Medium", topic: "Area-based probability" },
        { year: 2010, contest: "AMC 10B", number: 18, difficulty: "Medium-Hard", topic: "Two-variable geometric probability" },
        { year: 2013, contest: "AMC 10B", number: 16, difficulty: "Medium-Hard", topic: "Expected value with coins" },
        { year: 2016, contest: "AMC 10B", number: 17, difficulty: "Hard", topic: "Geometric probability with distance" },
        { year: 2018, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Expected value with linearity" },
        { year: 2021, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Geometric probability with regions" }
      ]
    }
  ]
});
