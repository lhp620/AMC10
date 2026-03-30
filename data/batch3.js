// AMC 10 Problem Sets — Batch 3 (Weeks 11–15)
// Auto-parsed from AMC10_Problem_Sets_Batch3_Weeks11-15.md

window.AMC10_BATCHES = window.AMC10_BATCHES || [];

window.AMC10_BATCHES.push({
  batchId: 3,
  title: "Batch 3 — Weeks 11–15",
  weeks: [
    // ═══════════════════════════════════════════════
    // WEEK 11: Pigeonhole Principle & Counting Meets Number Theory
    // ═══════════════════════════════════════════════
    {
      id: "week11",
      week: 11,
      title: "Pigeonhole Principle & Counting Meets Number Theory",
      icon: "🕳️",
      recap: `
        <h3>Pigeonhole Principle (PHP)</h3>
        <p>If <span class="math">n+1</span> objects are placed into <span class="math">n</span> boxes, at least one box contains ≥ 2 objects.</p>
        <p><strong>Generalized:</strong> If <span class="math">kn+1</span> objects → <span class="math">n</span> boxes, at least one box has ≥ <span class="math">k+1</span> objects.</p>
        <p><strong>When to use:</strong> "What is the minimum number to guarantee…" or "prove there must exist…"</p>
        <h3>Counting Meets Number Theory</h3>
        <ul>
          <li>"How many factors of N satisfy property X?" — prime factorization + counting</li>
          <li>"How many integers in [a,b] satisfy divisibility conditions?" — floor + inclusion-exclusion</li>
          <li>"How many ordered pairs with gcd/lcm conditions?" — substitution with <span class="math">\\\\gcd(m,n)=1</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w11p1", difficulty: 1,
          statement: `A drawer contains 10 red socks and 10 blue socks. How many socks must you draw (in the dark) to guarantee a matching pair?`,
          answer: "3",
          solution: `2 colors = 2 "holes." By PHP, drawing <span class="math">2 + 1 = \\\\boxed{3}</span> socks guarantees a matching pair.`
        },
        {
          id: "w11p2", difficulty: 1,
          statement: `How many even divisors does 180 have?`,
          answer: "12",
          solution: `<span class="math">180 = 2^2 \\\\times 3^2 \\\\times 5</span>. Total divisors = 18. Odd divisors (no factor of 2): <span class="math">(2+1)(1+1) = 6</span>.<br>Even divisors: <span class="math">18 - 6 = \\\\boxed{12}</span>.`
        },
        {
          id: "w11p3", difficulty: 1,
          statement: `Five integers are chosen from <span class="math">\\\\{1,2,3,\\\\ldots,8\\\\}</span>. Prove that two of them sum to 9.`,
          answer: "Proof",
          solution: `The pairs summing to 9: {1,8}, {2,7}, {3,6}, {4,5}. That's 4 "holes." Choosing 5 numbers, by PHP at least two come from the same pair, so they sum to 9. ✓`
        },
        {
          id: "w11p4", difficulty: 2,
          statement: `How many divisors of 720 are divisible by 6?`,
          answer: "16",
          solution: `<span class="math">720 = 2^4 \\\\times 3^2 \\\\times 5</span>. A divisor divisible by 6 must have ≥ 1 factor of 2 and ≥ 1 of 3.<br><span class="math">a \\\\in \\\\{1,2,3,4\\\\}</span>, <span class="math">b \\\\in \\\\{1,2\\\\}</span>, <span class="math">c \\\\in \\\\{0,1\\\\}</span>. Count: <span class="math">4 \\\\times 2 \\\\times 2 = \\\\boxed{16}</span>.`
        },
        {
          id: "w11p5", difficulty: 2,
          statement: `Among any 13 integers, prove that there exist two whose difference is divisible by 12.`,
          answer: "Proof",
          solution: `Every integer has remainder 0–11 when divided by 12. That's 12 possible remainders (holes). With 13 integers (pigeons), by PHP two share the same remainder, so their difference is divisible by 12. ✓`
        },
        {
          id: "w11p6", difficulty: 2,
          statement: `How many ordered pairs <span class="math">(a, b)</span> of positive integers satisfy <span class="math">\\\\text{lcm}(a, b) = 72</span>?`,
          answer: "35",
          solution: `<span class="math">72 = 2^3 \\\\times 3^2</span>.<br>For power of 2: <span class="math">\\\\max(\\\\alpha_1, \\\\alpha_2) = 3</span>. Pairs with max = 3: <span class="math">4^2 - 3^2 = 7</span>.<br>For power of 3: <span class="math">\\\\max(\\\\beta_1, \\\\beta_2) = 2</span>. Pairs with max = 2: <span class="math">3^2 - 2^2 = 5</span>.<br>Total: <span class="math">7 \\\\times 5 = \\\\boxed{35}</span>.`
        },
        {
          id: "w11p7", difficulty: 2,
          statement: `What is the minimum number of integers you must choose from <span class="math">\\\\{1,2,\\\\ldots,30\\\\}</span> to guarantee that at least one pair has one dividing the other?`,
          answer: "16",
          solution: `Write each integer as <span class="math">2^k \\\\times m</span> where <span class="math">m</span> is odd. The odd parts form 15 "holes." Two numbers with the same odd part — the smaller divides the larger.<br>By PHP, choosing <span class="math">15 + 1 = \\\\boxed{16}</span> integers guarantees a divisibility pair.`
        },
        {
          id: "w11p8", difficulty: 3,
          statement: `How many positive integers <span class="math">n \\\\le 1000</span> have exactly 3 positive divisors?`,
          answer: "11",
          solution: `<span class="math">\\\\tau(n) = 3</span>. Since 3 is prime, only form is <span class="math">n = p^2</span> for prime <span class="math">p</span>.<br>Need <span class="math">p^2 \\\\le 1000</span>, so <span class="math">p \\\\le 31.6</span>.<br>Primes ≤ 31: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31. That's <span class="math">\\\\boxed{11}</span>.`
        },
        {
          id: "w11p9", difficulty: 3,
          statement: `Five points are placed inside a unit square (<span class="math">1 \\\\times 1</span>). Prove that at least two of them are within distance <span class="math">\\\\frac{\\\\sqrt{2}}{2}</span> of each other.`,
          answer: "Proof",
          solution: `Divide the unit square into 4 smaller squares of side <span class="math">1/2</span>. By PHP, with 5 points and 4 squares, at least two are in the same small square.<br>Max distance in a <span class="math">1/2</span>-side square is the diagonal = <span class="math">\\\\frac{\\\\sqrt{2}}{2}</span>. ✓`
        },
        {
          id: "w11p10", difficulty: 3,
          statement: `For how many positive integers <span class="math">n \\\\le 200</span> is <span class="math">\\\\tau(n) = 6</span>?`,
          answer: "27",
          solution: `Form <span class="math">p^5</span>: only <span class="math">2^5 = 32</span> (since <span class="math">3^5 = 243 > 200</span>). 1 number.<br>Form <span class="math">p^2 q</span> (distinct primes): p=2: 14 values, p=3: 7, p=5: 3, p=7: 2. Total = 26.<br>Grand total: <span class="math">1 + 26 = \\\\boxed{27}</span>.`
        }
      ],
      amcRefs: [
        { year: 2004, contest: "AMC 10B", number: 15, difficulty: "Medium", topic: "Pigeonhole with sums" },
        { year: 2007, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Counting divisors with conditions" },
        { year: 2010, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Pigeonhole with remainders" },
        { year: 2012, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Counting integers with specific τ" },
        { year: 2015, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "LCM/GCD counting" },
        { year: 2017, contest: "AMC 10B", number: 17, difficulty: "Hard", topic: "Factor-counting meets combinatorics" },
        { year: 2021, contest: "AMC 10B", number: 17, difficulty: "Hard", topic: "Pigeonhole with geometric setup" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 12: Coordinate Geometry as Strategy & Conditional Probability
    // ═══════════════════════════════════════════════
    {
      id: "week12",
      week: 12,
      title: "Coordinate Geometry & Conditional Probability",
      icon: "📍",
      recap: `
        <h3>Coordinate Geometry as Strategy</h3>
        <p>Place figures on the coordinate plane to simplify computation:</p>
        <ul>
          <li>Put a right angle at the origin</li>
          <li>Put one side along the x-axis</li>
          <li>Center symmetric figures at the origin</li>
        </ul>
        <h3>Conditional Probability</h3>
        <p><span class="math">P(A|B) = \\\\frac{P(A \\\\cap B)}{P(B)}</span></p>
        <p><strong>Bayes' Theorem:</strong> <span class="math">P(A|B) = \\\\frac{P(B|A) \\\\cdot P(A)}{P(B)}</span></p>
      `,
      problems: [
        {
          id: "w12p1", difficulty: 1,
          statement: `In rectangle ABCD with <span class="math">AB = 6</span> and <span class="math">BC = 4</span>, M is the midpoint of BC. Find AM.`,
          answer: "2√10",
          solution: `Place <span class="math">A=(0,0)</span>, <span class="math">B=(6,0)</span>, <span class="math">C=(6,4)</span>. <span class="math">M = (6,2)</span>.<br><span class="math">AM = \\\\sqrt{36+4} = \\\\sqrt{40} = \\\\boxed{2\\\\sqrt{10}}</span>.`
        },
        {
          id: "w12p2", difficulty: 1,
          statement: `A bag has 5 red and 3 blue balls. Two drawn without replacement. Given the first is red, what's the probability the second is blue?`,
          answer: "3/7",
          solution: `After removing a red: 4 red, 3 blue remain, total 7.<br><span class="math">P = \\\\boxed{3/7}</span>.`
        },
        {
          id: "w12p3", difficulty: 1,
          statement: `Verify that the triangle with vertices <span class="math">(0,0), (4,0), (2,3)</span> is isosceles by computing all side lengths.`,
          answer: "Isosceles",
          solution: `Side 1: <span class="math">(0,0)</span> to <span class="math">(4,0) = 4</span>. Side 2: <span class="math">(0,0)</span> to <span class="math">(2,3) = \\\\sqrt{13}</span>. Side 3: <span class="math">(4,0)</span> to <span class="math">(2,3) = \\\\sqrt{13}</span>.<br>Sides 2 and 3 are equal → <span class="math">\\\\boxed{\\\\text{isosceles}}</span> ✓.`
        },
        {
          id: "w12p4", difficulty: 2,
          statement: `In equilateral triangle ABC with side 6, find the length of the median from A using coordinates.`,
          answer: "3√3",
          solution: `Place <span class="math">B=(0,0), C=(6,0), A=(3, 3\\\\sqrt{3})</span>. Midpoint of BC: <span class="math">M=(3,0)</span>.<br><span class="math">AM = \\\\sqrt{0 + 27} = \\\\boxed{3\\\\sqrt{3}}</span>.`
        },
        {
          id: "w12p5", difficulty: 2,
          statement: `1% of a population has a disease. A test has 99% sensitivity and 95% specificity. If a person tests positive, what's the probability they have the disease?`,
          answer: "1/6",
          solution: `<span class="math">P(D)=0.01, P(+|D)=0.99, P(+|D')=0.05</span>.<br><span class="math">P(+) = 0.0099 + 0.0495 = 0.0594</span>.<br><span class="math">P(D|+) = 0.0099/0.0594 = \\\\boxed{1/6 \\\\approx 16.7\\\\%}</span>.`
        },
        {
          id: "w12p6", difficulty: 2,
          statement: `Square ABCD has side 10. M is midpoint of AB, N is midpoint of CD. Lines AN and DM intersect at P. Find the area of triangle AMP.`,
          answer: "25/2",
          solution: `<span class="math">A=(0,0), B=(10,0), C=(10,10), D=(0,10)</span>. <span class="math">M=(5,0), N=(5,10)</span>.<br>Line AN: <span class="math">y=2x</span>. Line DM: <span class="math">y=-2x+10</span>. Intersection: <span class="math">P=(5/2, 5)</span>.<br>Triangle AMP: Shoelace gives <span class="math">\\\\boxed{25/2 = 12.5}</span>.`
        },
        {
          id: "w12p7", difficulty: 2,
          statement: `A box contains 4 red and 6 blue balls. Draw two without replacement. What is <span class="math">P(\\\\text{both red} \\\\mid \\\\text{at least one red})</span>?`,
          answer: "1/5",
          solution: `<span class="math">P(\\\\text{at least one red}) = 1 - C(6,2)/C(10,2) = 1 - 1/3 = 2/3</span>.<br><span class="math">P(\\\\text{both red}) = C(4,2)/C(10,2) = 6/45 = 2/15</span>.<br><span class="math">P = (2/15)/(2/3) = \\\\boxed{1/5}</span>.`
        },
        {
          id: "w12p8", difficulty: 3,
          statement: `Triangle ABC has <span class="math">A=(0,0), B=(8,0), C=(6,6)</span>. Point D on BC such that AD bisects angle A. Find the coordinates of D.`,
          answer: "(24−12√2, 36√2−48)",
          solution: `By angle bisector theorem: <span class="math">BD/DC = AB/AC = 8/(6\\\\sqrt{2}) = 2\\\\sqrt{2}/3</span>.<br>D divides BC in ratio <span class="math">2\\\\sqrt{2}:3</span>. After rationalization:<br><span class="math">D = \\\\boxed{(24 - 12\\\\sqrt{2},\\; 36\\\\sqrt{2} - 48) \\\\approx (7.03, 2.91)}</span>.`
        },
        {
          id: "w12p9", difficulty: 3,
          statement: `Cards labeled 1, 2, 3 in a hat. Draw two without replacement. Given the sum is odd, what is the probability the first card drawn was even?`,
          answer: "1/2",
          solution: `Draws with odd sum: (1,2), (2,1), (2,3), (3,2) — four outcomes.<br>First card even among those: (2,1) and (2,3) — two outcomes.<br><span class="math">P = 2/4 = \\\\boxed{1/2}</span>.`
        },
        {
          id: "w12p10", difficulty: 3,
          statement: `Trapezoid ABCD has <span class="math">AB \\\\parallel CD</span>, <span class="math">AB=10, CD=4</span>, legs <span class="math">AD=BC=5</span>. Find the area using coordinates.`,
          answer: "28",
          solution: `Place <span class="math">A=(-5,0), B=(5,0), D=(-2,h), C=(2,h)</span>.<br><span class="math">AD=5: \\\\sqrt{9+h^2}=5 \\\\Rightarrow h=4</span>.<br>Area <span class="math">= \\\\frac{1}{2}(10+4) \\\\times 4 = \\\\boxed{28}</span>.`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10B", number: 16, difficulty: "Medium", topic: "Coordinate geometry in triangles" },
        { year: 2007, contest: "AMC 10B", number: 15, difficulty: "Medium", topic: "Conditional probability" },
        { year: 2011, contest: "AMC 10B", number: 18, difficulty: "Medium-Hard", topic: "Coordinate placement for quadrilateral" },
        { year: 2013, contest: "AMC 10A", number: 16, difficulty: "Medium-Hard", topic: "Bayes' theorem setup" },
        { year: 2016, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Coordinate geometry with circles" },
        { year: 2018, contest: "AMC 10B", number: 16, difficulty: "Hard", topic: "Conditional probability, two-stage" },
        { year: 2022, contest: "AMC 10A", number: 17, difficulty: "Hard", topic: "Coordinate strategy for geometry" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 13: Advanced Quadratics & Discriminant
    // ═══════════════════════════════════════════════
    {
      id: "week13",
      week: 13,
      title: "Advanced Quadratics & Discriminant",
      icon: "📈",
      recap: `
        <h3>Discriminant</h3>
        <p>For <span class="math">ax^2+bx+c=0</span>, <span class="math">\\\\Delta = b^2 - 4ac</span>:</p>
        <ul>
          <li><span class="math">\\\\Delta > 0</span>: two distinct real roots</li>
          <li><span class="math">\\\\Delta = 0</span>: one repeated root</li>
          <li><span class="math">\\\\Delta < 0</span>: no real roots</li>
        </ul>
        <h3>Competition Uses</h3>
        <ul>
          <li>"For how many values of k does the equation have real/integer/equal roots?"</li>
          <li>Integer root problems: <span class="math">\\\\Delta</span> must be a perfect square</li>
          <li>Quadratics with parameters: treat k as the variable</li>
        </ul>
      `,
      problems: [
        {
          id: "w13p1", difficulty: 1,
          statement: `For what values of <span class="math">k</span> does <span class="math">x^2 + 4x + k = 0</span> have two distinct real roots?`,
          answer: "k < 4",
          solution: `<span class="math">\\\\Delta = 16 - 4k > 0 \\\\Rightarrow k < 4</span>. Answer: <span class="math">\\\\boxed{k < 4}</span>.`
        },
        {
          id: "w13p2", difficulty: 1,
          statement: `How many real solutions does <span class="math">2x^2 - 3x + 5 = 0</span> have?`,
          answer: "0",
          solution: `<span class="math">\\\\Delta = 9 - 40 = -31 < 0</span>. Answer: <span class="math">\\\\boxed{0}</span> real solutions.`
        },
        {
          id: "w13p3", difficulty: 1,
          statement: `Find all values of <span class="math">k</span> such that <span class="math">x^2 - 6x + k = 0</span> has a repeated root.`,
          answer: "9",
          solution: `<span class="math">\\\\Delta = 36 - 4k = 0 \\\\Rightarrow k = \\\\boxed{9}</span>. The repeated root is <span class="math">x = 3</span>.`
        },
        {
          id: "w13p4", difficulty: 2,
          statement: `For how many positive integers <span class="math">k \\\\le 50</span> does <span class="math">x^2 - 2kx + k + 6 = 0</span> have integer roots?`,
          answer: "2",
          solution: `By Vieta's, roots <span class="math">r+s=2k, rs=k+6</span>. Need <span class="math">(k-3)(k+2)</span> to be a perfect square.<br>Setting <span class="math">k=(a^2+6)/(2a-1)</span> and checking: only <span class="math">k=3</span> (roots both 3) and <span class="math">k=7</span> (roots 1, 13) work.<br>Answer: <span class="math">\\\\boxed{2}</span>.`
        },
        {
          id: "w13p5", difficulty: 2,
          statement: `Find all values of <span class="math">a</span> such that <span class="math">x^2 + ax + a + 3 = 0</span> has two roots that are both negative.`,
          answer: "a ≥ 6",
          solution: `Need: (1) <span class="math">\\\\Delta \\\\ge 0</span>: <span class="math">a \\\\le -2</span> or <span class="math">a \\\\ge 6</span>. (2) Sum <span class="math">= -a < 0 \\\\Rightarrow a > 0</span>. (3) Product <span class="math">= a+3 > 0 \\\\Rightarrow a > -3</span>.<br>Combined: <span class="math">\\\\boxed{a \\\\ge 6}</span>.`
        },
        {
          id: "w13p6", difficulty: 2,
          statement: `The equation <span class="math">x^2 + bx + c = 0</span> has roots that differ by 4. Express <span class="math">c</span> in terms of <span class="math">b</span>.`,
          answer: "(b² − 16)/4",
          solution: `Let roots be <span class="math">r</span> and <span class="math">r+4</span>. By Vieta's: <span class="math">r = (-b-4)/2</span>.<br><span class="math">c = r(r+4) = \\\\frac{(-b-4)(-b+4)}{4} = \\\\boxed{\\\\frac{b^2 - 16}{4}}</span>.`
        },
        {
          id: "w13p7", difficulty: 3,
          statement: `For how many integers <span class="math">n</span> with <span class="math">1 \\\\le n \\\\le 100</span> does <span class="math">x^2 + x - n = 0</span> have integer roots?`,
          answer: "9",
          solution: `Roots satisfy <span class="math">n = r(r+1)</span> (product of consecutive integers).<br><span class="math">r=1: 2</span>, <span class="math">r=2: 6</span>, ..., <span class="math">r=9: 90</span>. (<span class="math">r=10: 110 > 100</span>.)<br>Values: 2, 6, 12, 20, 30, 42, 56, 72, 90. That's <span class="math">\\\\boxed{9}</span>.`
        },
        {
          id: "w13p8", difficulty: 3,
          statement: `The quadratic <span class="math">f(x) = x^2 - px + q</span> has two positive integer roots. If <span class="math">f(3) = 3</span>, find <span class="math">p + q</span>.`,
          answer: "34",
          solution: `<span class="math">f(3)=9-3p+q=3 \\\\Rightarrow q=3p-6</span>. Then <span class="math">rs=3(r+s)-6</span>.<br>SFFT: <span class="math">(r-3)(s-3)=3</span>. Factor pair (1,3): <span class="math">r=4, s=6</span>.<br><span class="math">p=10, q=24, p+q=\\\\boxed{34}</span>.`
        },
        {
          id: "w13p9", difficulty: 3,
          statement: `Find all real values of <span class="math">a</span> for which the system <span class="math">x+y=a</span> and <span class="math">xy=a</span> has at least one real solution.`,
          answer: "a ≤ 0 or a ≥ 4",
          solution: `<span class="math">x, y</span> are roots of <span class="math">t^2 - at + a = 0</span>.<br>For real solutions: <span class="math">\\\\Delta = a^2 - 4a \\\\ge 0 \\\\Rightarrow a(a-4) \\\\ge 0</span>.<br>Answer: <span class="math">\\\\boxed{a \\\\le 0 \\\\text{ or } a \\\\ge 4}</span>.`
        },
        {
          id: "w13p10", difficulty: 3,
          statement: `The equation <span class="math">x^4 - 4x^2 + k = 0</span> has exactly two distinct real solutions. Find all possible values of <span class="math">k</span>.`,
          answer: "k < 0 or k = 4",
          solution: `Substitute <span class="math">u=x^2</span>: <span class="math">u^2 - 4u + k = 0</span>. Solutions: <span class="math">u = 2 \\\\pm \\\\sqrt{4-k}</span>.<br>Case A: one <span class="math">u > 0</span>, one <span class="math">u < 0</span> → 2 real x. Requires <span class="math">k < 0</span>.<br>Case D: <span class="math">u_1 = u_2 = 2</span> → <span class="math">x = \\\\pm\\\\sqrt{2}</span>, 2 solutions. Requires <span class="math">k = 4</span>.<br>Answer: <span class="math">\\\\boxed{k < 0 \\\\text{ or } k = 4}</span>.`
        }
      ],
      amcRefs: [
        { year: 2002, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Prime roots + Vieta's" },
        { year: 2005, contest: "AMC 10B", number: 16, difficulty: "Medium", topic: "Quadratic with parameter" },
        { year: 2009, contest: "AMC 10B", number: 17, difficulty: "Medium-Hard", topic: "Discriminant conditions" },
        { year: 2012, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Integer roots counting" },
        { year: 2015, contest: "AMC 10B", number: 17, difficulty: "Hard", topic: "Quadratic with constraints on roots" },
        { year: 2019, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Discriminant + Vieta's combined" },
        { year: 2023, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Quartic via substitution" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 14: Mass Points, Stewart's Theorem, Angle Bisector & Ptolemy's
    // ═══════════════════════════════════════════════
    {
      id: "week14",
      week: 14,
      title: "Mass Points, Stewart's, Bisector & Ptolemy's",
      icon: "⚖️",
      recap: `
        <h3>Mass Point Geometry</h3>
        <p>Assign masses to vertices so cevians balance. If <span class="math">BD/DC = m/n</span>, assign mass <span class="math">n</span> to B and <span class="math">m</span> to C.</p>
        <h3>Stewart's Theorem</h3>
        <p>Cevian AD with <span class="math">BD=m, DC=n, AD=d</span>: <span class="math">b^2 m + c^2 n = a(d^2 + mn)</span></p>
        <h3>Angle Bisector Theorem</h3>
        <p>Bisector from A divides BC as <span class="math">BD/DC = AB/AC</span>.</p>
        <h3>Ptolemy's Theorem</h3>
        <p>Cyclic quadrilateral ABCD: <span class="math">AC \\\\cdot BD = AB \\\\cdot CD + AD \\\\cdot BC</span></p>
      `,
      problems: [
        {
          id: "w14p1", difficulty: 1,
          statement: `In triangle ABC, D is on BC with <span class="math">BD/DC = 3/2</span>. Using mass points, what masses should B and C receive?`,
          answer: "B = 2, C = 3",
          solution: `To balance at D: <span class="math">\\\\text{mass}(B)/\\\\text{mass}(C) = DC/BD = 2/3</span>.<br>Assign <span class="math">\\\\boxed{B=2, C=3}</span>. Mass(D) = 5.`
        },
        {
          id: "w14p2", difficulty: 1,
          statement: `In triangle ABC, <span class="math">AB=10, AC=6, BC=8</span>. The angle bisector from A meets BC at D. Find BD.`,
          answer: "5",
          solution: `By angle bisector theorem: <span class="math">BD/DC = AB/AC = 10/6 = 5/3</span>.<br><span class="math">BD = 8 \\\\times 5/8 = \\\\boxed{5}</span>.`
        },
        {
          id: "w14p3", difficulty: 1,
          statement: `A cyclic quadrilateral has sides <span class="math">AB=3, BC=4, CD=5, DA=6</span>. If diagonal <span class="math">AC=7</span>, find BD using Ptolemy's.`,
          answer: "39/7",
          solution: `<span class="math">AC \\\\cdot BD = AB \\\\cdot CD + BC \\\\cdot DA = 15 + 24 = 39</span>.<br><span class="math">7 \\\\cdot BD = 39 \\\\Rightarrow BD = \\\\boxed{39/7}</span>.`
        },
        {
          id: "w14p4", difficulty: 2,
          statement: `In triangle ABC with <span class="math">AB=7, AC=9, BC=10</span>, find the length of the median from A.`,
          answer: "2√10",
          solution: `Median formula: <span class="math">m_a^2 = \\\\frac{2b^2+2c^2-a^2}{4} = \\\\frac{2(81)+2(49)-100}{4} = \\\\frac{160}{4} = 40</span>.<br><span class="math">m_a = \\\\boxed{2\\\\sqrt{10}}</span>.`
        },
        {
          id: "w14p5", difficulty: 2,
          statement: `In triangle ABC, <span class="math">BD/DC=1/3</span> and <span class="math">AE/EC=2/1</span>. Lines AD and BE intersect at P. Find <span class="math">BP/PE</span> using mass points.`,
          answer: "1/2",
          solution: `From BD/DC=1/3: B=6, C=2. From AE/EC=2/1 with C=2: A=1.<br>Mass(E)=A+C=3. <span class="math">BP/PE = \\\\text{mass}(E)/\\\\text{mass}(B) = 3/6 = \\\\boxed{1/2}</span>.`
        },
        {
          id: "w14p6", difficulty: 2,
          statement: `Cyclic quadrilateral ABCD with all sides equal to 5. Find diagonal AC.`,
          answer: "5√2",
          solution: `A cyclic equilateral quadrilateral is a square. Diagonal = <span class="math">5\\\\sqrt{2}</span>.<br>Ptolemy's check: <span class="math">AC \\\\cdot BD = 25+25=50</span>. By symmetry <span class="math">AC=BD</span>, so <span class="math">AC^2=50</span>, <span class="math">AC = \\\\boxed{5\\\\sqrt{2}}</span>.`
        },
        {
          id: "w14p7", difficulty: 2,
          statement: `In triangle ABC, <span class="math">AB=13, BC=14, AC=15</span>. Find the length of the altitude from A to BC.`,
          answer: "12",
          solution: `By Heron's: <span class="math">s=21</span>, Area <span class="math">= \\\\sqrt{21 \\\\times 8 \\\\times 7 \\\\times 6} = 84</span>.<br>Altitude: <span class="math">84 = \\\\frac{1}{2}(14)h \\\\Rightarrow h = \\\\boxed{12}</span>.`
        },
        {
          id: "w14p8", difficulty: 3,
          statement: `In triangle ABC, <span class="math">AB=6, AC=8, BC=10</span>. Let I be the incenter. Find the distance from I to side BC.`,
          answer: "2",
          solution: `This is a right triangle (<span class="math">6^2+8^2=10^2</span>). Area = 24. <span class="math">s=12</span>.<br>Inradius <span class="math">r = 24/12 = \\\\boxed{2}</span>.`
        },
        {
          id: "w14p9", difficulty: 3,
          statement: `Triangle ABC has <span class="math">AB=5, BC=7, CA=8</span>. Find the length of the angle bisector from B to AC.`,
          answer: "5√7/3",
          solution: `By angle bisector theorem: <span class="math">AD=10/3, DC=14/3</span>.<br>Stewart's: <span class="math">49(10/3)+25(14/3) = 8(BD^2 + 140/9)</span>.<br>Solving: <span class="math">BD^2 = 175/9</span>, <span class="math">BD = \\\\boxed{5\\\\sqrt{7}/3}</span>.`
        },
        {
          id: "w14p10", difficulty: 3,
          statement: `Cyclic quadrilateral ABCD has <span class="math">AB=2, BC=6, CD=4, DA=4</span>. Find diagonal AC.`,
          answer: "16√7/7",
          solution: `Using law of cosines in △ABC and △ACD with <span class="math">\\\\angle B + \\\\angle D = 180°</span>:<br><span class="math">40-24\\\\cos B = 32+32\\\\cos B \\\\Rightarrow \\\\cos B = 1/7</span>.<br><span class="math">AC^2 = 256/7</span>, <span class="math">AC = \\\\boxed{16\\\\sqrt{7}/7}</span>.`
        }
      ],
      amcRefs: [
        { year: 2004, contest: "AMC 10B", number: 17, difficulty: "Medium", topic: "Angle bisector theorem" },
        { year: 2008, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Mass points for cevian ratios" },
        { year: 2010, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Stewart's theorem application" },
        { year: 2013, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Cyclic quadrilateral + Ptolemy's" },
        { year: 2016, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Triangle cevian intersection" },
        { year: 2019, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Angle bisector + area" },
        { year: 2022, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Ptolemy's theorem" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 15: 3D Geometry
    // ═══════════════════════════════════════════════
    {
      id: "week15",
      week: 15,
      title: "3D Geometry",
      icon: "📦",
      recap: `
        <h3>Key Formulas</h3>
        <ul>
          <li><strong>Rectangular prism:</strong> <span class="math">V=lwh</span>, space diagonal = <span class="math">\\\\sqrt{l^2+w^2+h^2}</span></li>
          <li><strong>Cylinder:</strong> <span class="math">V=\\\\pi r^2 h</span>, SA = <span class="math">2\\\\pi r^2 + 2\\\\pi rh</span></li>
          <li><strong>Cone:</strong> <span class="math">V=\\\\frac{1}{3}\\\\pi r^2 h</span></li>
          <li><strong>Sphere:</strong> <span class="math">V=\\\\frac{4}{3}\\\\pi r^3</span>, SA = <span class="math">4\\\\pi r^2</span></li>
        </ul>
        <h3>Key Techniques</h3>
        <ul>
          <li><strong>Cross-sections:</strong> Cut a 3D figure with a plane</li>
          <li><strong>Unfolding:</strong> Unfold to 2D for shortest surface paths</li>
          <li><strong>Inscribed/circumscribed:</strong> Use cross-section with inscribed circle</li>
        </ul>
      `,
      problems: [
        {
          id: "w15p1", difficulty: 1,
          statement: `A rectangular box has dimensions <span class="math">3 \\\\times 4 \\\\times 5</span>. Find its space diagonal.`,
          answer: "5√2",
          solution: `<span class="math">d = \\\\sqrt{9+16+25} = \\\\sqrt{50} = \\\\boxed{5\\\\sqrt{2}}</span>.`
        },
        {
          id: "w15p2", difficulty: 1,
          statement: `A cylinder has radius 3 and height 10. Find its volume and total surface area.`,
          answer: "V = 90π, SA = 78π",
          solution: `<span class="math">V = \\\\pi(9)(10) = 90\\\\pi</span>. <span class="math">SA = 2\\\\pi(9) + 2\\\\pi(3)(10) = 18\\\\pi + 60\\\\pi = \\\\boxed{78\\\\pi}</span>.`
        },
        {
          id: "w15p3", difficulty: 1,
          statement: `A sphere has surface area <span class="math">100\\\\pi</span>. Find its volume.`,
          answer: "500π/3",
          solution: `<span class="math">4\\\\pi r^2 = 100\\\\pi \\\\Rightarrow r = 5</span>. <span class="math">V = \\\\frac{4}{3}\\\\pi(125) = \\\\boxed{500\\\\pi/3}</span>.`
        },
        {
          id: "w15p4", difficulty: 2,
          statement: `A cone has radius 6 and slant height 10. Find the height and volume.`,
          answer: "96π",
          solution: `<span class="math">h = \\\\sqrt{100-36} = 8</span>. <span class="math">V = \\\\frac{1}{3}\\\\pi(36)(8) = \\\\boxed{96\\\\pi}</span>.`
        },
        {
          id: "w15p5", difficulty: 2,
          statement: `A cube has side 4. Find the area of the cross-section through vertices <span class="math">B=(4,0,0), D=(0,4,0), A'=(0,0,4)</span>.`,
          answer: "8√3",
          solution: `<span class="math">BD = DA' = A'B = 4\\\\sqrt{2}</span>. Equilateral triangle with side <span class="math">4\\\\sqrt{2}</span>.<br>Area = <span class="math">\\\\frac{\\\\sqrt{3}}{4}(4\\\\sqrt{2})^2 = \\\\frac{\\\\sqrt{3}}{4}(32) = \\\\boxed{8\\\\sqrt{3}}</span>.`
        },
        {
          id: "w15p6", difficulty: 2,
          statement: `A sphere is inscribed in a cube of side 6. Find the volume of the space inside the cube but outside the sphere.`,
          answer: "216 − 36π",
          solution: `Inscribed sphere: <span class="math">r=3</span>. <span class="math">V_{\\\\text{sphere}} = 36\\\\pi</span>. <span class="math">V_{\\\\text{cube}} = 216</span>.<br>Space between = <span class="math">\\\\boxed{216 - 36\\\\pi}</span>.`
        },
        {
          id: "w15p7", difficulty: 2,
          statement: `An ant on a cylinder (radius 2, height 6) walks from a point on the bottom rim to the diametrically opposite point on the top rim via the shortest surface path. How far?`,
          answer: "√(4π² + 36)",
          solution: `Unroll the cylinder: rectangle of width <span class="math">4\\\\pi</span> and height 6. Diametrically opposite = halfway around = <span class="math">2\\\\pi</span> on the unrolled rectangle.<br>Distance = <span class="math">\\\\sqrt{(2\\\\pi)^2 + 36} = \\\\boxed{\\\\sqrt{4\\\\pi^2+36}}</span>.`
        },
        {
          id: "w15p8", difficulty: 3,
          statement: `A sphere is inscribed in a cone with base radius 6 and height 8. Find the radius of the sphere.`,
          answer: "3",
          solution: `Cross-section: isosceles triangle with base 12, height 8, slant sides 10.<br><span class="math">s = 16</span>, Area = 48. Inradius <span class="math">r = 48/16 = \\\\boxed{3}</span>.`
        },
        {
          id: "w15p9", difficulty: 3,
          statement: `A regular tetrahedron has edge length 6. Find its volume.`,
          answer: "18√2",
          solution: `For edge <span class="math">a</span>: <span class="math">V = \\\\frac{a^3}{6\\\\sqrt{2}}</span>.<br><span class="math">V = \\\\frac{216}{6\\\\sqrt{2}} = \\\\frac{36}{\\\\sqrt{2}} = \\\\boxed{18\\\\sqrt{2}}</span>.`
        },
        {
          id: "w15p10", difficulty: 3,
          statement: `A rectangular box has <span class="math">l+w+h=12</span> and surface area 94. Find the space diagonal.`,
          answer: "5√2",
          solution: `<span class="math">SA = 2(lw+lh+wh) = 94 \\\\Rightarrow lw+lh+wh = 47</span>.<br><span class="math">(l+w+h)^2 = l^2+w^2+h^2+2(lw+lh+wh)</span>.<br><span class="math">144 = l^2+w^2+h^2+94 \\\\Rightarrow l^2+w^2+h^2 = 50</span>.<br>Diagonal = <span class="math">\\\\sqrt{50} = \\\\boxed{5\\\\sqrt{2}}</span>.`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Rectangular box diagonal" },
        { year: 2006, contest: "AMC 10B", number: 17, difficulty: "Medium", topic: "Cone volume" },
        { year: 2010, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Sphere inscribed in cone" },
        { year: 2012, contest: "AMC 10A", number: 17, difficulty: "Medium-Hard", topic: "Cross-section of solid" },
        { year: 2014, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Tetrahedron volume" },
        { year: 2017, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "3D distance + unfolding" },
        { year: 2021, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Inscribed sphere problems" }
      ]
    }
  ]
});
