// AMC 10 Problem Sets — Batch 1 (Weeks 1–5)
// Auto-parsed from AMC10_Problem_Sets_Batch1_Weeks1-5.md

window.AMC10_BATCHES = window.AMC10_BATCHES || [];

window.AMC10_BATCHES.push({
  batchId: 1,
  title: "Batch 1 — Weeks 1–5",
  weeks: [
    // ═══════════════════════════════════════════════
    // WEEK 1: Vieta's Formulas
    // ═══════════════════════════════════════════════
    {
      id: "week1",
      week: 1,
      title: "Vieta's Formulas",
      icon: "📐",
      recap: `
        <h3>Vieta's Formulas</h3>
        <p>For quadratic <span class="math">ax^2 + bx + c = 0</span> with roots <span class="math">r, s</span>:</p>
        <ul>
          <li><span class="math">r + s = -\\frac{b}{a}</span></li>
          <li><span class="math">rs = \\frac{c}{a}</span></li>
        </ul>
        <p><strong>Key derived identities:</strong></p>
        <ul>
          <li><span class="math">r^2 + s^2 = (r + s)^2 - 2rs</span></li>
          <li><span class="math">\\frac{1}{r} + \\frac{1}{s} = \\frac{r + s}{rs}</span></li>
          <li><span class="math">|r - s| = \\sqrt{(r + s)^2 - 4rs}</span></li>
        </ul>
        <p>For cubic <span class="math">ax^3 + bx^2 + cx + d = 0</span> with roots <span class="math">r, s, t</span>:</p>
        <ul>
          <li><span class="math">r + s + t = -\\frac{b}{a}</span></li>
          <li><span class="math">rs + rt + st = \\frac{c}{a}</span></li>
          <li><span class="math">rst = -\\frac{d}{a}</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w1p1",
          difficulty: 1,
          statement: `The roots of <span class="math">x^2 - 9x + 20 = 0</span> are <span class="math">r</span> and <span class="math">s</span>. Find <span class="math">rs</span> without solving the equation.`,
          answer: "20",
          solution: `By Vieta's, <span class="math">rs = \\frac{c}{a} = \\frac{20}{1} = \\boxed{20}</span>.`
        },
        {
          id: "w1p2",
          difficulty: 1,
          statement: `The sum of two numbers is 10 and their product is 21. Find the sum of their squares.`,
          answer: "58",
          solution: `<span class="math">r + s = 10</span>, <span class="math">rs = 21</span>.<br><span class="math">r^2 + s^2 = (r+s)^2 - 2rs = 100 - 42 = \\boxed{58}</span>.`
        },
        {
          id: "w1p3",
          difficulty: 1,
          statement: `If the roots of <span class="math">x^2 + 6x + k = 0</span> are equal, find <span class="math">k</span>.`,
          answer: "9",
          solution: `Equal roots means discriminant = 0.<br><span class="math">36 - 4k = 0</span>, so <span class="math">k = \\boxed{9}</span>.<br>Alternatively: if roots are equal to <span class="math">r</span>, then <span class="math">2r = -6</span> so <span class="math">r = -3</span>, and <span class="math">k = r^2 = 9</span>.`
        },
        {
          id: "w1p4",
          difficulty: 2,
          statement: `The roots of <span class="math">x^2 - 5x + 3 = 0</span> are <span class="math">r</span> and <span class="math">s</span>. Find the value of <span class="math">r^3 + s^3</span>.`,
          answer: "80",
          solution: `<span class="math">r + s = 5</span>, <span class="math">rs = 3</span>.<br><span class="math">r^3 + s^3 = (r + s)(r^2 - rs + s^2) = (r + s)[(r+s)^2 - 3rs]</span><br><span class="math">= 5[25 - 9] = 5 \\times 16 = \\boxed{80}</span>.`
        },
        {
          id: "w1p5",
          difficulty: 2,
          statement: `The roots of <span class="math">2x^2 - 7x + 6 = 0</span> are <span class="math">r</span> and <span class="math">s</span>. Find the quadratic equation whose roots are <span class="math">\\frac{1}{r}</span> and <span class="math">\\frac{1}{s}</span>.`,
          answer: "6x² − 7x + 2 = 0",
          solution: `<span class="math">r + s = \\frac{7}{2}</span>, <span class="math">rs = 3</span>.<br>New roots: <span class="math">\\frac{1}{r} + \\frac{1}{s} = \\frac{r+s}{rs} = \\frac{7/2}{3} = \\frac{7}{6}</span>.<br><span class="math">\\frac{1}{r} \\cdot \\frac{1}{s} = \\frac{1}{rs} = \\frac{1}{3}</span>.<br>New equation: <span class="math">x^2 - \\frac{7}{6}x + \\frac{1}{3} = 0</span>, or <span class="math">\\boxed{6x^2 - 7x + 2 = 0}</span>.`
        },
        {
          id: "w1p6",
          difficulty: 2,
          statement: `For how many integer values of <span class="math">k</span> does <span class="math">x^2 + kx + 36 = 0</span> have two positive integer roots?`,
          answer: "5",
          solution: `We need positive integers <span class="math">r, s</span> with <span class="math">rs = 36</span> and <span class="math">r + s = -k</span>.<br>Factor pairs of 36: <span class="math">(1,36), (2,18), (3,12), (4,9), (6,6)</span>.<br>Each gives a unique value of <span class="math">k = -(r+s)</span>: <span class="math">-37, -20, -15, -13, -12</span>.<br>Answer: <span class="math">\\boxed{5}</span> values.`
        },
        {
          id: "w1p7",
          difficulty: 2,
          statement: `The polynomial <span class="math">x^3 - 6x^2 + 11x - 6 = 0</span> has three positive integer roots. Find them.`,
          answer: "1, 2, 3",
          solution: `By Vieta's: <span class="math">r + s + t = 6</span>, <span class="math">rs + rt + st = 11</span>, <span class="math">rst = 6</span>.<br>We need three positive integers summing to 6 with product 6.<br>Try: 1, 2, 3. Check: sum = 6 ✓, product = 6 ✓, pairwise sums of products = 2+3+6 = 11 ✓.<br>Roots are <span class="math">\\boxed{1, 2, 3}</span>.`
        },
        {
          id: "w1p8",
          difficulty: 3,
          statement: `All roots of <span class="math">z^6 - 10z^5 + Az^4 + Bz^3 + Cz^2 + Dz + 16 = 0</span> are positive integers. Find <span class="math">B</span>.`,
          answer: "−88",
          solution: `By Vieta's: sum of roots = 10, product of roots = 16.<br>We need 6 positive integers summing to 10 with product 16.<br><span class="math">16 = 2^4</span>, so try: <span class="math">2, 2, 2, 2, 1, 1</span>. Sum = 10 ✓, product = 16 ✓.<br>Polynomial = <span class="math">(z-2)^4(z-1)^2</span>.<br>Expanding: <span class="math">z^6 - 10z^5 + 41z^4 - 88z^3 + 104z^2 - 64z + 16</span>.<br>So <span class="math">B = \\boxed{-88}</span>.<br><em>(Based on 2021 AMC 10A #14.)</em>`
        },
        {
          id: "w1p9",
          difficulty: 3,
          statement: `The roots of the polynomial <span class="math">10x^3 - 39x^2 + 29x - 6</span> are the height, length, and width of a rectangular box. A new box is formed by increasing each edge by 2. What is the volume of the new box?`,
          answer: "30",
          solution: `Let roots be <span class="math">a, b, c</span>. New volume = <span class="math">(a+2)(b+2)(c+2)</span>.<br><span class="math">= abc + 2(ab+ac+bc) + 4(a+b+c) + 8</span>.<br>By Vieta's: <span class="math">a+b+c = \\frac{39}{10}</span>, <span class="math">ab+ac+bc = \\frac{29}{10}</span>, <span class="math">abc = \\frac{6}{10} = \\frac{3}{5}</span>.<br><span class="math">= \\frac{3}{5} + 2 \\cdot \\frac{29}{10} + 4 \\cdot \\frac{39}{10} + 8 = \\frac{6+58+156+80}{10} = \\frac{300}{10} = \\boxed{30}</span>.<br><em>(2022 AMC 10A #16.)</em>`
        },
        {
          id: "w1p10",
          difficulty: 3,
          statement: `The roots of <span class="math">x^2 - mx + n = 0</span> are twice the roots of <span class="math">x^2 - px + m = 0</span>. Neither <span class="math">m</span> nor <span class="math">n</span> is zero. What is the value of <span class="math">\\frac{n}{p}</span>?`,
          answer: "8",
          solution: `Let roots of second equation be <span class="math">r, s</span>. Then <span class="math">r + s = p</span>, <span class="math">rs = m</span>.<br>Roots of first equation are <span class="math">2r, 2s</span>. Then <span class="math">2r + 2s = m</span> and <span class="math">(2r)(2s) = n</span>.<br>So <span class="math">m = 2(r+s) = 2p</span>, and <span class="math">n = 4rs = 4m = 4(2p) = 8p</span>.<br><span class="math">\\frac{n}{p} = \\boxed{8}</span>.<br><em>(Based on 2005 AMC 10B #16.)</em>`
        }
      ],
      amcRefs: [
        { year: 2002, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Quadratic with prime roots, Vieta's" },
        { year: 2002, contest: "AMC 10B", number: 10, difficulty: "Medium", topic: "Equation with roots equal to coefficients" },
        { year: 2005, contest: "AMC 10A", number: 10, difficulty: "Medium", topic: "Discriminant + single solution" },
        { year: 2005, contest: "AMC 10B", number: 16, difficulty: "Medium-Hard", topic: "Roots of one equation related to another" },
        { year: 2017, contest: "AMC 10A", number: 12, difficulty: "Medium", topic: "Quadratic with integer constraints" },
        { year: 2021, contest: "AMC 10A", number: 14, difficulty: "Hard", topic: "6th-degree polynomial with integer roots" },
        { year: 2022, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Cubic + Vieta's for box volume" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 2: Modular Arithmetic
    // ═══════════════════════════════════════════════
    {
      id: "week2",
      week: 2,
      title: "Modular Arithmetic",
      icon: "🔢",
      recap: `
        <h3>Modular Arithmetic</h3>
        <p>"<span class="math">a \\equiv b \\pmod{n}</span>" means <span class="math">n</span> divides <span class="math">(a - b)</span>, i.e., same remainder when divided by <span class="math">n</span>.</p>
        <p><strong>Rules:</strong> if <span class="math">a \\equiv b</span> and <span class="math">c \\equiv d \\pmod{n}</span>, then:</p>
        <ul>
          <li><span class="math">a + c \\equiv b + d \\pmod{n}</span></li>
          <li><span class="math">a \\times c \\equiv b \\times d \\pmod{n}</span></li>
          <li><span class="math">a^k \\equiv b^k \\pmod{n}</span></li>
        </ul>
        <p><strong>Units digit</strong> = value mod 10. <strong>Last two digits</strong> = value mod 100.</p>
        <p><strong>Pattern method for powers:</strong> Compute <span class="math">a^1, a^2, a^3, a^4 \\ldots \\pmod{n}</span> until it cycles. Cycle length divides <span class="math">\\varphi(n)</span>.</p>
        <p><strong>Key facts:</strong></p>
        <ul>
          <li>For <span class="math">n \\geq 5</span>, <span class="math">n! \\equiv 0 \\pmod{10}</span> — so only <span class="math">1!+2!+3!+4!</span> matter for units digit problems</li>
          <li>Fermat's little theorem: if <span class="math">p</span> is prime and <span class="math">\\gcd(a,p) = 1</span>, then <span class="math">a^{p-1} \\equiv 1 \\pmod{p}</span></li>
        </ul>
      `,
      problems: [
        {
          id: "w2p1",
          difficulty: 1,
          statement: `What is the remainder when 47 is divided by 7?`,
          answer: "5",
          solution: `<span class="math">47 = 6 \\times 7 + 5</span>. Remainder = <span class="math">\\boxed{5}</span>.`
        },
        {
          id: "w2p2",
          difficulty: 1,
          statement: `What is the units digit of <span class="math">3^{20}</span>?`,
          answer: "1",
          solution: `Powers of 3 cycle: 3, 9, 7, 1, 3, 9, 7, 1… Cycle length = 4.<br><span class="math">20 \\mod 4 = 0</span>, so same as <span class="math">3^4</span>, units digit = <span class="math">\\boxed{1}</span>.`
        },
        {
          id: "w2p3",
          difficulty: 1,
          statement: `What is the remainder when <span class="math">100 \\times 101 \\times 102</span> is divided by 3?`,
          answer: "0",
          solution: `<span class="math">100 \\equiv 1</span>, <span class="math">101 \\equiv 2</span>, <span class="math">102 \\equiv 0 \\pmod{3}</span>.<br>Product <span class="math">\\equiv 1 \\times 2 \\times 0 = \\boxed{0} \\pmod{3}</span>.`
        },
        {
          id: "w2p4",
          difficulty: 2,
          statement: `What is the units digit of <span class="math">7^{777}</span>?`,
          answer: "7",
          solution: `Powers of 7 cycle: 7, 9, 3, 1. Cycle = 4.<br><span class="math">777 \\mod 4 = 1</span> (since 776 = 194 × 4).<br>Units digit = <span class="math">7^1 \\mod 10 = \\boxed{7}</span>.`
        },
        {
          id: "w2p5",
          difficulty: 2,
          statement: `What is the remainder when <span class="math">2^0 + 2^1 + 2^2 + \\cdots + 2^{10}</span> is divided by 7?`,
          answer: "3",
          solution: `Powers of 2 mod 7: 1, 2, 4, 1, 2, 4, 1, 2, 4, 1, 2. Cycle = {1,2,4}, length 3.<br>11 terms: (1+2+4) + (1+2+4) + (1+2+4) + 1 + 2 = 7+7+7+3 = 24.<br><span class="math">24 \\mod 7 = \\boxed{3}</span>.`
        },
        {
          id: "w2p6",
          difficulty: 2,
          statement: `Prove that no perfect square ends in the digits 23.`,
          answer: "Proof",
          solution: `We need <span class="math">n^2 \\equiv 23 \\pmod{100}</span>.<br>Check <span class="math">n^2 \\mod 4</span>: all squares are <span class="math">0</span> or <span class="math">1 \\pmod{4}</span>.<br>But <span class="math">23 \\mod 4 = 3</span>. Since no square is <span class="math">\\equiv 3 \\pmod{4}</span>, no square can end in 23. ✓`
        },
        {
          id: "w2p7",
          difficulty: 2,
          statement: `What is the remainder when <span class="math">1! + 2! + 3! + \\cdots + 99!</span> is divided by 18?`,
          answer: "9",
          solution: `For <span class="math">n \\geq 6</span>, <span class="math">n!</span> contains <span class="math">2 \\times 3^2 = 18</span> as a factor, so <span class="math">n! \\equiv 0 \\pmod{18}</span>.<br>Sum of <span class="math">1!</span> through <span class="math">5! = 1 + 2 + 6 + 24 + 120 = 153</span>.<br><span class="math">153 \\mod 18: 18 \\times 8 = 144</span>, <span class="math">153 - 144 = \\boxed{9}</span>.`
        },
        {
          id: "w2p8",
          difficulty: 3,
          statement: `What is the tens digit of <span class="math">7^{2026}</span>?`,
          answer: "4",
          solution: `We need <span class="math">7^{2026} \\mod 100</span>. By Euler's theorem, <span class="math">\\varphi(100) = 40</span>, so <span class="math">7^{40} \\equiv 1 \\pmod{100}</span>.<br><span class="math">2026 \\mod 40 = 26</span>. So <span class="math">7^{2026} \\equiv 7^{26} \\pmod{100}</span>.<br>Compute: <span class="math">7^2 = 49</span>, <span class="math">7^4 = 49^2 = 2401 \\equiv 1 \\pmod{100}</span>.<br><span class="math">7^{26} = 7^{24} \\times 7^2 = (7^4)^6 \\times 49 = 1^6 \\times 49 = 49 \\pmod{100}</span>.<br>Tens digit = <span class="math">\\boxed{4}</span>.`
        },
        {
          id: "w2p9",
          difficulty: 3,
          statement: `Find the last two digits of <span class="math">3^{100}</span>.`,
          answer: "01",
          solution: `Need <span class="math">3^{100} \\mod 100</span>.<br><span class="math">3^1 = 3, 3^2 = 9, 3^4 = 81, 3^{10} \\equiv 49, 3^{20} = 49^2 = 2401 \\equiv 1 \\pmod{100}</span>.<br>So <span class="math">3^{20} \\equiv 1 \\pmod{100}</span>. <span class="math">100 \\mod 20 = 0</span>, so <span class="math">3^{100} = (3^{20})^5 \\equiv 1^5 = 1 \\pmod{100}</span>.<br>Last two digits = <span class="math">\\boxed{01}</span>.`
        },
        {
          id: "w2p10",
          difficulty: 3,
          statement: `What is the remainder when <span class="math">1^2 + 2^2 + 3^2 + \\cdots + 100^2</span> is divided by 4?`,
          answer: "2",
          solution: `Squares mod 4: if <span class="math">n</span> is even, <span class="math">n^2 \\equiv 0</span>; if <span class="math">n</span> is odd, <span class="math">n^2 \\equiv 1 \\pmod{4}</span>.<br>Among 1 to 100: 50 odd numbers, 50 even numbers.<br>Sum mod 4 <span class="math">\\equiv 50 \\times 1 + 50 \\times 0 = 50 \\equiv \\boxed{2} \\pmod{4}</span>.<br>Verify: sum <span class="math">= \\frac{100 \\cdot 101 \\cdot 201}{6} = 338350</span>. <span class="math">338350 \\mod 4 = 2</span> ✓.`
        }
      ],
      amcRefs: [
        { year: 2007, contest: "AMC 10A", number: 13, difficulty: "Medium", topic: "Units digit of a power" },
        { year: 2010, contest: "AMC 10A", number: 11, difficulty: "Medium", topic: "Remainder of sum of factorials" },
        { year: 2012, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Modular arithmetic with products" },
        { year: 2014, contest: "AMC 10A", number: 15, difficulty: "Medium-Hard", topic: "Last digit patterns" },
        { year: 2016, contest: "AMC 10B", number: 15, difficulty: "Medium-Hard", topic: "Divisibility and remainders" },
        { year: 2018, contest: "AMC 10A", number: 15, difficulty: "Hard", topic: "Modular arithmetic with exponents" },
        { year: 2019, contest: "AMC 10A", number: 14, difficulty: "Hard", topic: "Sum of remainders" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 3: Inclusion-Exclusion & Complementary Counting
    // ═══════════════════════════════════════════════
    {
      id: "week3",
      week: 3,
      title: "Inclusion-Exclusion & Complementary Counting",
      icon: "🔗",
      recap: `
        <h3>Inclusion-Exclusion &amp; Complementary Counting</h3>
        <p><strong>Complementary counting:</strong> <span class="math">P(\\text{at least one}) = \\text{Total} - P(\\text{none})</span>.</p>
        <p><strong>Inclusion-Exclusion (2 sets):</strong></p>
        <p><span class="math">|A \\cup B| = |A| + |B| - |A \\cap B|</span></p>
        <p><strong>Inclusion-Exclusion (3 sets):</strong></p>
        <p><span class="math">|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|</span></p>
        <p><strong>When to use complement:</strong> Whenever the problem says "at least one," or when counting directly has many cases but counting the opposite is simpler.</p>
      `,
      problems: [
        {
          id: "w3p1",
          difficulty: 1,
          statement: `In a group of 50 people, 30 like chocolate and 25 like vanilla. If everyone likes at least one flavor, how many like both?`,
          answer: "5",
          solution: `<span class="math">|C \\cup V| = 50 = 30 + 25 - |C \\cap V|</span>.<br>So <span class="math">|C \\cap V| = \\boxed{5}</span>.`
        },
        {
          id: "w3p2",
          difficulty: 1,
          statement: `How many integers from 1 to 100 are NOT divisible by 2 or 3?`,
          answer: "33",
          solution: `Divisible by 2: 50. By 3: 33. By both (6): 16.<br>By 2 or 3: <span class="math">50 + 33 - 16 = 67</span>.<br>NOT divisible by 2 or 3: <span class="math">100 - 67 = \\boxed{33}</span>.`
        },
        {
          id: "w3p3",
          difficulty: 1,
          statement: `A 4-digit password uses digits 0–9. How many passwords have at least one 0?`,
          answer: "3439",
          solution: `Total 4-digit passwords: <span class="math">10^4 = 10000</span>.<br>Passwords with NO 0: <span class="math">9^4 = 6561</span>.<br>At least one 0: <span class="math">10000 - 6561 = \\boxed{3439}</span>.`
        },
        {
          id: "w3p4",
          difficulty: 2,
          statement: `How many integers from 1 to 1000 are divisible by 2, 3, or 5?`,
          answer: "734",
          solution: `<span class="math">|2| = 500, |3| = 333, |5| = 200</span>.<br><span class="math">|2 \\cap 3| = |6| = 166, |2 \\cap 5| = |10| = 100, |3 \\cap 5| = |15| = 66</span>.<br><span class="math">|2 \\cap 3 \\cap 5| = |30| = 33</span>.<br>Answer = <span class="math">500 + 333 + 200 - 166 - 100 - 66 + 33 = \\boxed{734}</span>.`
        },
        {
          id: "w3p5",
          difficulty: 2,
          statement: `How many 3-letter "words" (using A–Z) have at least one vowel (A, E, I, O, U)?`,
          answer: "8315",
          solution: `Total: <span class="math">26^3 = 17576</span>.<br>No vowels (21 consonants only): <span class="math">21^3 = 9261</span>.<br>At least one vowel: <span class="math">17576 - 9261 = \\boxed{8315}</span>.`
        },
        {
          id: "w3p6",
          difficulty: 2,
          statement: `There are 100 students. 60 study math, 50 study science, 40 study English. 30 study math and science, 20 study math and English, 25 study science and English, and 10 study all three. How many study at least one subject?`,
          answer: "85",
          solution: `<span class="math">|M \\cup S \\cup E| = 60 + 50 + 40 - 30 - 20 - 25 + 10 = \\boxed{85}</span>.`
        },
        {
          id: "w3p7",
          difficulty: 2,
          statement: `How many integers from 1 to 500 are not divisible by 4, 6, or 10?`,
          answer: "316",
          solution: `Divisible by 4: 125. By 6: 83. By 10: 50.<br>By lcm(4,6)=12: 41. By lcm(4,10)=20: 25. By lcm(6,10)=30: 16. By lcm(4,6,10)=60: 8.<br>By 4 or 6 or 10: <span class="math">125 + 83 + 50 - 41 - 25 - 16 + 8 = 184</span>.<br>NOT divisible: <span class="math">500 - 184 = \\boxed{316}</span>.`
        },
        {
          id: "w3p8",
          difficulty: 3,
          statement: `Eight people sit in a row. How many seating arrangements have at least two of Alice, Bob, and Carol sitting next to each other?`,
          answer: "25920",
          solution: `Total arrangements: <span class="math">8!</span>.<br>Arrangements where NONE of A, B, C are adjacent:<br>Place the other 5 people: <span class="math">5!</span> ways. Creates 6 gaps: _ P _ P _ P _ P _ P _.<br>Choose 3 of 6 gaps for A, B, C: <span class="math">\\binom{6}{3}</span> ways. Arrange: <span class="math">3!</span> ways.<br>None adjacent: <span class="math">5! \\times \\binom{6}{3} \\times 3! = 120 \\times 20 \\times 6 = 14400</span>.<br>At least two adjacent: <span class="math">8! - 14400 = 40320 - 14400 = \\boxed{25920}</span>.`
        },
        {
          id: "w3p9",
          difficulty: 3,
          statement: `How many 5-digit numbers (10000–99999) have at least one repeated digit?`,
          answer: "62784",
          solution: `Total 5-digit numbers: 90000.<br>No repeated digits: first digit 9 choices (1–9), second 9, third 8, fourth 7, fifth 6.<br><span class="math">= 9 \\times 9 \\times 8 \\times 7 \\times 6 = 27216</span>.<br>At least one repeat: <span class="math">90000 - 27216 = \\boxed{62784}</span>.`
        },
        {
          id: "w3p10",
          difficulty: 3,
          statement: `How many integers from 1 to 1000 are coprime to 30? (i.e., share no prime factor with 30)`,
          answer: "266",
          solution: `<span class="math">30 = 2 \\times 3 \\times 5</span>. Coprime to 30 means not divisible by 2, 3, or 5.<br>From Problem 4, divisible by 2, 3, or 5: 734.<br>Coprime: <span class="math">1000 - 734 = \\boxed{266}</span>.<br>Check: <span class="math">\\frac{\\varphi(30)}{30} \\times 1000 = \\frac{8}{30} \\times 1000 \\approx 266.7</span>, so 266 is correct. ✓`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10A", number: 11, difficulty: "Easy-Medium", topic: "Basic inclusion-exclusion with two sets" },
        { year: 2004, contest: "AMC 10B", number: 13, difficulty: "Medium", topic: "Counting integers with divisibility" },
        { year: 2007, contest: "AMC 10B", number: 14, difficulty: "Medium", topic: "Complementary counting with digits" },
        { year: 2011, contest: "AMC 10A", number: 12, difficulty: "Medium", topic: "Inclusion-exclusion with Euler totient idea" },
        { year: 2015, contest: "AMC 10A", number: 13, difficulty: "Medium-Hard", topic: "Complementary counting with restrictions" },
        { year: 2017, contest: "AMC 10B", number: 16, difficulty: "Hard", topic: "3-set inclusion-exclusion" },
        { year: 2019, contest: "AMC 10B", number: 17, difficulty: "Hard", topic: "Complementary counting in combinatorics" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 4: Stars and Bars & Casework
    // ═══════════════════════════════════════════════
    {
      id: "week4",
      week: 4,
      title: "Stars and Bars & Casework",
      icon: "⭐",
      recap: `
        <h3>Stars and Bars &amp; Casework</h3>
        <p><strong>Stars and Bars:</strong> Distributing <span class="math">n</span> identical items into <span class="math">k</span> distinct bins (bins can be empty):</p>
        <p><span class="math">\\binom{n + k - 1}{k - 1}</span></p>
        <p><strong>Each bin ≥ 1:</strong> Substitute <span class="math">x_i = y_i + 1</span> to reduce:</p>
        <p><span class="math">\\binom{n - 1}{k - 1}</span></p>
        <p><strong>With upper bounds:</strong> Use inclusion-exclusion after basic stars-and-bars.</p>
        <p><strong>Casework:</strong> Split into non-overlapping, exhaustive cases. Count each, then add.</p>
      `,
      problems: [
        {
          id: "w4p1",
          difficulty: 1,
          statement: `How many ways can you put 5 identical apples into 3 distinct baskets?`,
          answer: "21",
          solution: `<span class="math">\\binom{5 + 3 - 1}{3 - 1} = \\binom{7}{2} = \\boxed{21}</span>.`
        },
        {
          id: "w4p2",
          difficulty: 1,
          statement: `How many ways can you give 6 identical cookies to 4 children so each child gets at least one?`,
          answer: "10",
          solution: `<span class="math">\\binom{6 - 1}{4 - 1} = \\binom{5}{3} = \\boxed{10}</span>.`
        },
        {
          id: "w4p3",
          difficulty: 1,
          statement: `How many two-digit numbers have digits that sum to 10?`,
          answer: "9",
          solution: `Number = <span class="math">(a)(b)</span>, <span class="math">a \\in \\{1,\\ldots,9\\}</span>, <span class="math">b \\in \\{0,\\ldots,9\\}</span>, <span class="math">a + b = 10</span>.<br><span class="math">a = 1 \\to b = 9</span> ✓, <span class="math">a = 2 \\to b = 8</span> ✓, …, <span class="math">a = 9 \\to b = 1</span> ✓.<br>Answer: <span class="math">\\boxed{9}</span>.`
        },
        {
          id: "w4p4",
          difficulty: 2,
          statement: `How many non-negative integer solutions does <span class="math">x + y + z = 12</span> have, with <span class="math">x \\leq 4</span>?`,
          answer: "55",
          solution: `Without restriction: <span class="math">\\binom{14}{2} = 91</span>.<br><span class="math">x \\geq 5</span>: let <span class="math">x' = x - 5</span>, then <span class="math">x' + y + z = 7</span>. Solutions: <span class="math">\\binom{9}{2} = 36</span>.<br>With <span class="math">x \\leq 4</span>: <span class="math">91 - 36 = \\boxed{55}</span>.`
        },
        {
          id: "w4p5",
          difficulty: 2,
          statement: `How many ways can 10 identical books be placed on 4 distinct shelves such that no shelf has more than 5 books?`,
          answer: "146",
          solution: `Unrestricted: <span class="math">\\binom{13}{3} = 286</span>.<br>Subtract: at least one shelf has ≥ 6 books. If shelf <span class="math">i</span> has ≥ 6, let <span class="math">x_i' = x_i - 6</span>, new sum = 4: <span class="math">\\binom{7}{3} = 35</span>. Four shelves: <span class="math">4 \\times 35 = 140</span>.<br>Can two shelves each have ≥ 6? Sum ≥ 12 > 10, impossible.<br>Answer: <span class="math">286 - 140 = \\boxed{146}</span>.`
        },
        {
          id: "w4p6",
          difficulty: 2,
          statement: `How many three-digit numbers have their digits in strictly increasing order?`,
          answer: "84",
          solution: `We need digits <span class="math">d_1 < d_2 < d_3</span> where <span class="math">d_1 \\geq 1</span> and <span class="math">d_3 \\leq 9</span>.<br>Choose any 3 digits from <span class="math">\\{1, 2, \\ldots, 9\\}</span>: <span class="math">\\binom{9}{3} = \\boxed{84}</span>.<br>(The increasing order is forced once we pick the 3 digits.)`
        },
        {
          id: "w4p7",
          difficulty: 2,
          statement: `How many ways can you make change for 50 cents using only dimes (10¢), nickels (5¢), and pennies (1¢)?`,
          answer: "36",
          solution: `Let <span class="math">d</span> = dimes, <span class="math">n</span> = nickels, <span class="math">p</span> = pennies. <span class="math">10d + 5n + p = 50</span>.<br>Casework on <span class="math">d</span>:<br>• <span class="math">d = 0</span>: <span class="math">n = 0,...,10</span> → 11 ways<br>• <span class="math">d = 1</span>: <span class="math">n = 0,...,8</span> → 9 ways<br>• <span class="math">d = 2</span>: <span class="math">n = 0,...,6</span> → 7 ways<br>• <span class="math">d = 3</span>: <span class="math">n = 0,...,4</span> → 5 ways<br>• <span class="math">d = 4</span>: <span class="math">n = 0,...,2</span> → 3 ways<br>• <span class="math">d = 5</span>: <span class="math">n = 0</span> → 1 way<br>Total: <span class="math">11+9+7+5+3+1 = \\boxed{36}</span>.`
        },
        {
          id: "w4p8",
          difficulty: 3,
          statement: `How many positive integers less than 1000 have the property that the sum of their digits equals 10?`,
          answer: "63",
          solution: `We need <span class="math">d_1 + d_2 + d_3 = 10</span> where <span class="math">d_i \\in \\{0,...,9\\}</span> (pad with leading zeros, exclude 000).<br>Without upper bound: <span class="math">\\binom{12}{2} = 66</span>.<br>Subtract <span class="math">d_i \\geq 10</span>: let <span class="math">d_i' = d_i - 10</span>, sum = 0, one solution per digit. 3 ways.<br>Two digits ≥ 10? Sum ≥ 20 > 10, impossible.<br>With upper bounds: <span class="math">66 - 3 = 63</span>. Exclude 000 (sum ≠ 10). Answer: <span class="math">\\boxed{63}</span>.`
        },
        {
          id: "w4p9",
          difficulty: 3,
          statement: `A bag has 3 red, 4 blue, and 5 green marbles. How many ways can you choose 5 marbles such that at least one color is missing?`,
          answer: "202",
          solution: `Total: <span class="math">\\binom{12}{5} = 792</span>.<br>All three colors present: casework on <span class="math">(r,b,g)</span> with <span class="math">r+b+g = 5</span>, <span class="math">r \\geq 1, b \\geq 1, g \\geq 1</span>:<br>• (1,1,3): <span class="math">3 \\times 4 \\times 10 = 120</span><br>• (1,2,2): <span class="math">3 \\times 6 \\times 10 = 180</span><br>• (1,3,1): <span class="math">3 \\times 4 \\times 5 = 60</span><br>• (2,1,2): <span class="math">3 \\times 4 \\times 10 = 120</span><br>• (2,2,1): <span class="math">3 \\times 6 \\times 5 = 90</span><br>• (3,1,1): <span class="math">1 \\times 4 \\times 5 = 20</span><br>Total = 590. At least one missing: <span class="math">792 - 590 = \\boxed{202}</span>.`
        },
        {
          id: "w4p10",
          difficulty: 3,
          statement: `How many ordered triples of positive integers <span class="math">(a, b, c)</span> satisfy <span class="math">a + b + c = 20</span> and <span class="math">a \\leq b \\leq c</span>?`,
          answer: "33",
          solution: `Directly enumerate with <span class="math">a \\leq b \\leq c</span>, <span class="math">a + b + c = 20</span>, <span class="math">a \\geq 1</span>.<br><span class="math">a \\leq 20/3 \\approx 6.67</span>, so <span class="math">a \\leq 6</span>.<br>• <span class="math">a=1</span>: <span class="math">b + c = 19, b \\leq 9</span> → 9 ways<br>• <span class="math">a=2</span>: <span class="math">b + c = 18, b \\leq 9</span> → 8 ways<br>• <span class="math">a=3</span>: <span class="math">b + c = 17, b \\leq 8</span> → 6 ways<br>• <span class="math">a=4</span>: <span class="math">b + c = 16, b \\leq 8</span> → 5 ways<br>• <span class="math">a=5</span>: <span class="math">b + c = 15, b \\leq 7</span> → 3 ways<br>• <span class="math">a=6</span>: <span class="math">b + c = 14, b \\leq 7</span> → 2 ways<br>Total: <span class="math">9+8+6+5+3+2 = \\boxed{33}</span>.`
        }
      ],
      amcRefs: [
        { year: 2006, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Stars and bars with coins" },
        { year: 2008, contest: "AMC 10A", number: 16, difficulty: "Medium", topic: "Digit sum casework" },
        { year: 2011, contest: "AMC 10B", number: 16, difficulty: "Medium-Hard", topic: "Ordered triples with constraints" },
        { year: 2013, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Casework on geometric configurations" },
        { year: 2016, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Stars and bars with upper bounds" },
        { year: 2018, contest: "AMC 10B", number: 17, difficulty: "Hard", topic: "Casework counting" },
        { year: 2019, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Combinatorial distribution" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 5: Circle Theorems & Power of a Point
    // ═══════════════════════════════════════════════
    {
      id: "week5",
      week: 5,
      title: "Circle Theorems & Power of a Point",
      icon: "⭕",
      recap: `
        <h3>Circle Theorems &amp; Power of a Point</h3>
        <p><strong>Inscribed angle</strong> = ½ × (intercepted arc).</p>
        <p><strong>Inscribed angle on semicircle</strong> = 90°.</p>
        <p><strong>Tangent ⊥ radius</strong> at point of tangency.</p>
        <p><strong>Two tangents</strong> from same external point are equal.</p>
        <p><strong>Angles in same arc</strong> are equal.</p>
        <h4>Power of a Point (PoP):</h4>
        <ul>
          <li>Chords intersecting inside: <span class="math">PA \\times PB = PC \\times PD</span></li>
          <li>Secants from outside: <span class="math">PA \\times PB = PC \\times PD</span></li>
          <li>Tangent-secant: <span class="math">PT^2 = PA \\times PB</span></li>
          <li>All are the same theorem: <span class="math">|\\text{power}| = |d^2 - r^2|</span> where <span class="math">d</span> = distance from P to center</li>
        </ul>
      `,
      problems: [
        {
          id: "w5p1",
          difficulty: 1,
          statement: `In a circle, central angle <span class="math">AOB = 140°</span>. Find the inscribed angle <span class="math">\\angle APB</span> where <span class="math">P</span> is on the major arc.`,
          answer: "70°",
          solution: `Inscribed angle on major arc subtends minor arc of 140°.<br><span class="math">\\angle APB = \\frac{140}{2} = \\boxed{70°}</span>.`
        },
        {
          id: "w5p2",
          difficulty: 1,
          statement: `Two tangent lines are drawn from point <span class="math">P</span> to a circle with center <span class="math">O</span> and radius 5. If <span class="math">OP = 13</span>, find the length of each tangent.`,
          answer: "12",
          solution: `<span class="math">PT^2 + 5^2 = 13^2</span> (right triangle <span class="math">OTP</span>).<br><span class="math">PT^2 = 169 - 25 = 144</span>. <span class="math">PT = \\boxed{12}</span>.`
        },
        {
          id: "w5p3",
          difficulty: 1,
          statement: `Two chords <span class="math">AB</span> and <span class="math">CD</span> intersect at point <span class="math">P</span> inside a circle. If <span class="math">AP = 3</span>, <span class="math">PB = 12</span>, <span class="math">CP = 4</span>, find <span class="math">PD</span>.`,
          answer: "9",
          solution: `<span class="math">AP \\times PB = CP \\times PD</span>.<br><span class="math">3 \\times 12 = 4 \\times PD</span>. <span class="math">PD = \\boxed{9}</span>.`
        },
        {
          id: "w5p4",
          difficulty: 2,
          statement: `A tangent from point <span class="math">P</span> touches the circle at <span class="math">T</span>. A secant from <span class="math">P</span> passes through the circle at <span class="math">A</span> and <span class="math">B</span>, with <span class="math">PA = 4</span> and <span class="math">AB = 12</span>. Find <span class="math">PT</span>.`,
          answer: "8",
          solution: `<span class="math">PB = PA + AB = 16</span>.<br><span class="math">PT^2 = PA \\times PB = 4 \\times 16 = 64</span>. <span class="math">PT = \\boxed{8}</span>.`
        },
        {
          id: "w5p5",
          difficulty: 2,
          statement: `In a circle with center <span class="math">O</span> and radius 10, chord <span class="math">AB</span> has length 16. Find the distance from <span class="math">O</span> to chord <span class="math">AB</span>.`,
          answer: "6",
          solution: `The perpendicular from <span class="math">O</span> to <span class="math">AB</span> bisects <span class="math">AB</span>. Half-chord = 8.<br><span class="math">d^2 + 8^2 = 10^2</span>. <span class="math">d^2 = 100 - 64 = 36</span>. <span class="math">d = \\boxed{6}</span>.`
        },
        {
          id: "w5p6",
          difficulty: 2,
          statement: `Quadrilateral <span class="math">ABCD</span> is inscribed in a circle. If <span class="math">\\angle A = 75°</span> and <span class="math">\\angle B = 110°</span>, find <span class="math">\\angle C</span> and <span class="math">\\angle D</span>.`,
          answer: "∠C = 105°, ∠D = 70°",
          solution: `Opposite angles sum to 180° in a cyclic quadrilateral.<br><span class="math">\\angle C = 180° - \\angle A = 105°</span>.<br><span class="math">\\angle D = 180° - \\angle B = 70°</span>.<br><span class="math">\\boxed{\\angle C = 105°, \\angle D = 70°}</span>.`
        },
        {
          id: "w5p7",
          difficulty: 2,
          statement: `A circle has center <span class="math">O</span> and radius 5. Point <span class="math">P</span> is 3 units from the center (inside the circle). A chord through <span class="math">P</span> has lengths <span class="math">PA</span> and <span class="math">PB</span>. If <span class="math">PA = 2</span>, find <span class="math">PB</span>.`,
          answer: "8",
          solution: `Power of a point (inside): <span class="math">PA \\times PB = r^2 - d^2 = 25 - 9 = 16</span>.<br><span class="math">2 \\times PB = 16</span>. <span class="math">PB = \\boxed{8}</span>.`
        },
        {
          id: "w5p8",
          difficulty: 3,
          statement: `Two concentric circles have radii 5 and 8. A chord of the larger circle is tangent to the smaller circle. Find the length of this chord.`,
          answer: "2√39",
          solution: `The tangent point is the closest point of the chord to the center. Distance from center to chord = 5 (radius of inner circle).<br>Half-chord<span class="math">^2 = 8^2 - 5^2 = 64 - 25 = 39</span>.<br>Chord <span class="math">= 2\\sqrt{39} = \\boxed{2\\sqrt{39}} \\approx 12.49</span>.`
        },
        {
          id: "w5p9",
          difficulty: 3,
          statement: `From a point <span class="math">P</span> outside a circle, two secants are drawn. The first intersects the circle at <span class="math">A</span> and <span class="math">B</span> (with <span class="math">PA = 3</span>, <span class="math">PB = 12</span>). The second intersects at <span class="math">C</span> and <span class="math">D</span> (with <span class="math">PC = 4</span>). A tangent from <span class="math">P</span> has length <span class="math">t</span>. Find <span class="math">PD</span> and <span class="math">t</span>.`,
          answer: "PD = 9, t = 6",
          solution: `Power of P = <span class="math">PA \\times PB = 3 \\times 12 = 36</span>.<br><span class="math">PC \\times PD = 36</span>, so <span class="math">PD = \\frac{36}{4} = 9</span>.<br><span class="math">t^2 = 36</span>, so <span class="math">t = 6</span>.<br><span class="math">\\boxed{PD = 9, \\; t = 6}</span>.`
        },
        {
          id: "w5p10",
          difficulty: 3,
          statement: `Triangle <span class="math">ABC</span> has <span class="math">AB = 5</span>, <span class="math">BC = 6</span>, <span class="math">AC = 7</span>. A circle is inscribed in the triangle (incircle). Find the radius of the incircle.`,
          answer: "2√6/3",
          solution: `<span class="math">s = \\frac{5+6+7}{2} = 9</span>.<br>Area by Heron's: <span class="math">\\sqrt{9 \\times 4 \\times 3 \\times 2} = \\sqrt{216} = 6\\sqrt{6}</span>.<br>Inradius <span class="math">r = \\frac{\\text{Area}}{s} = \\frac{6\\sqrt{6}}{9} = \\boxed{\\frac{2\\sqrt{6}}{3}}</span>.<br>(Uses: Area = <span class="math">r \\times s</span>.)`
        }
      ],
      amcRefs: [
        { year: 2002, contest: "AMC 10B", number: 18, difficulty: "Medium", topic: "Circles intersection counting" },
        { year: 2004, contest: "AMC 10A", number: 15, difficulty: "Medium", topic: "Inscribed angle theorem" },
        { year: 2010, contest: "AMC 10B", number: 16, difficulty: "Medium-Hard", topic: "Tangent length from external point" },
        { year: 2013, contest: "AMC 10B", number: 18, difficulty: "Hard", topic: "Power of a point application" },
        { year: 2016, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Cyclic quadrilateral + angles" },
        { year: 2018, contest: "AMC 10A", number: 22, difficulty: "Hard", topic: "Circle geometry with multiple theorems" },
        { year: 2023, contest: "AMC 10A", number: 17, difficulty: "Hard", topic: "Geometric configuration with circles" }
      ]
    }
  ]
});
