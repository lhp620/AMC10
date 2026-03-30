// AMC 10 Problem Sets — Batch 5 (Weeks 21–25)
// Auto-parsed from AMC10_Problem_Sets_Batch5_Weeks21-25.md

window.AMC10_BATCHES = window.AMC10_BATCHES || [];

window.AMC10_BATCHES.push({
  batchId: 5,
  title: "Batch 5 — Weeks 21–25",
  weeks: [
    // ═══════════════════════════════════════════════
    // WEEK 21: Multi-Step Problem Solving
    // ═══════════════════════════════════════════════
    {
      id: "week21",
      week: 21,
      title: "Multi-Step Problem Solving",
      icon: "🧠",
      recap: `
        <h3>Multi-Step Problem Solving</h3>
        <p>AMC 10 problems 17–22 almost always require combining 2–3 techniques.</p>
        <h4>Common Combinations</h4>
        <ul>
          <li>Vieta's + counting</li>
          <li>Geometry + algebra (coordinates + equations)</li>
          <li>Number theory + counting</li>
          <li>Probability + recursion</li>
          <li>Floor function + number theory</li>
        </ul>
        <h4>Key Strategies</h4>
        <ul>
          <li><strong>Try small cases:</strong> If the problem asks about n = 2026, try n = 1, 2, 3 first</li>
          <li><strong>Work backwards:</strong> Plug in answer choices</li>
          <li><strong>Change representation:</strong> A counting problem might be easier as geometry</li>
        </ul>
      `,
      problems: [
        {
          id: "w21p1", difficulty: 1,
          statement: `A rectangle has perimeter 40 and area 96. Find its dimensions.`,
          answer: "8 × 12",
          solution: `<span class="math">l+w=20, lw=96</span>. Roots of <span class="math">t^2-20t+96=0 \\\\Rightarrow (t-8)(t-12)=0</span>.<br>Dimensions: <span class="math">\\\\boxed{8 \\\\times 12}</span>. (Vieta's + word problem.)`
        },
        {
          id: "w21p2", difficulty: 1,
          statement: `How many positive integers <span class="math">n \\\\le 50</span> are divisible by 3 but not by 4?`,
          answer: "12",
          solution: `Divisible by 3: <span class="math">\\\\lfloor 50/3 \\\\rfloor = 16</span>. By 12 (both 3 and 4): <span class="math">\\\\lfloor 50/12 \\\\rfloor = 4</span>.<br>Answer: <span class="math">16-4 = \\\\boxed{12}</span>. (Floor function + inclusion-exclusion.)`
        },
        {
          id: "w21p3", difficulty: 1,
          statement: `The roots of <span class="math">x^2-7x+k=0</span> are both prime. Find <span class="math">k</span>.`,
          answer: "10",
          solution: `<span class="math">p+q=7</span> (odd), so one root is 2 (the only even prime), other is 5.<br><span class="math">k = 2 \\\\times 5 = \\\\boxed{10}</span>. (Vieta's + parity + primes.)`
        },
        {
          id: "w21p4", difficulty: 2,
          statement: `A circle is inscribed in a triangle with sides 10, 10, 12. Find the inradius.`,
          answer: "3",
          solution: `<span class="math">s=16</span>. Heron's: Area <span class="math">= \\\\sqrt{16 \\\\times 6 \\\\times 6 \\\\times 4} = 48</span>.<br><span class="math">r = 48/16 = \\\\boxed{3}</span>. (Heron's + incircle.)`
        },
        {
          id: "w21p5", difficulty: 2,
          statement: `A bug starts at vertex A of a regular hexagon and moves to an adjacent vertex (equally likely each direction). What is the probability it reaches the opposite vertex D before returning to A?`,
          answer: "1/3",
          solution: `By symmetry, WLOG first step goes to vertex 1. Set up recurrence:<br><span class="math">p(1)=p(2)/2</span>, <span class="math">p(2)=p(1)/2+1/2</span>. Solving: <span class="math">p(1)=\\\\boxed{1/3}</span>. (Probability + recursion + symmetry.)`
        },
        {
          id: "w21p6", difficulty: 2,
          statement: `Rectangle ABCD has <span class="math">AB=6, BC=8</span>. Point E is on CD with <span class="math">DE=3</span>. Line AE extended meets the extension of BC at F. Find BF.`,
          answer: "16",
          solution: `Coordinates: <span class="math">A=(0,0), E=(3,8)</span>. Line AE: <span class="math">y=8x/3</span>.<br>Line BC: <span class="math">x=6</span>. <span class="math">F=(6,16)</span>. <span class="math">BF=16-0=\\\\boxed{16}</span>. (Coordinate geometry + similar triangles.)`
        },
        {
          id: "w21p7", difficulty: 3,
          statement: `How many 4-digit numbers have digit sum equal to 9?`,
          answer: "165",
          solution: `Let <span class="math">e_1=d_1-1</span>, so <span class="math">e_1+d_2+d_3+d_4=8</span> with all ≥ 0.<br><span class="math">\\\\binom{11}{3}=165</span>. No over-count since no variable can reach 9.<br>Answer: <span class="math">\\\\boxed{165}</span>. (Stars and bars + leading digit change.)`
        },
        {
          id: "w21p8", difficulty: 3,
          statement: `Triangle ABC has <span class="math">AB=13, BC=14, CA=15</span>. D is on BC with <span class="math">AD \\\\perp BC</span>. E is the midpoint of AC. Find DE.`,
          answer: "7.5",
          solution: `Set <span class="math">B=(0,0), C=(14,0)</span>. Find <span class="math">A=(5,12)</span>.<br><span class="math">D=(5,0)</span>. <span class="math">E=(19/2, 6)</span>.<br><span class="math">DE = \\\\sqrt{(9/2)^2+36} = \\\\sqrt{225/4} = \\\\boxed{15/2 = 7.5}</span>. (Coordinates + altitude + midpoint.)`
        },
        {
          id: "w21p9", difficulty: 3,
          statement: `A positive integer <span class="math">n</span> has the property that <span class="math">n, n+10, n+20</span> are all prime. Find all possible values of <span class="math">n</span>.`,
          answer: "3",
          solution: `Check <span class="math">n \\\\bmod 3</span>:<br><span class="math">n \\\\equiv 0</span>: <span class="math">n=3</span>. Check: 3, 13, 23 all prime ✓.<br><span class="math">n \\\\equiv 1</span>: <span class="math">n+20 \\\\equiv 0 \\\\pmod{3}</span>, composite. ✗<br><span class="math">n \\\\equiv 2</span>: <span class="math">n+10 \\\\equiv 0 \\\\pmod{3}</span>, composite. ✗<br>Answer: <span class="math">\\\\boxed{n=3}</span>. (Modular arithmetic + primes.)`
        },
        {
          id: "w21p10", difficulty: 3,
          statement: `Five fair coins are flipped. What is the expected number of heads that are adjacent to at least one other head?`,
          answer: "13/8",
          solution: `For interior coin <span class="math">i</span>: <span class="math">P(X_i=1)=3/8</span>. For end coin: <span class="math">P=1/4</span>.<br>By linearity: <span class="math">E = 2(1/4)+3(3/8) = 1/2+9/8 = \\\\boxed{13/8}</span>. (Expected value + indicator variables.)`
        }
      ],
      amcRefs: [
        { year: 2006, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Geometry + algebra combination" },
        { year: 2010, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Number theory + counting" },
        { year: 2013, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Probability + recursion" },
        { year: 2015, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Multi-step geometry" },
        { year: 2018, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Digit sum + stars and bars" },
        { year: 2021, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Vieta's + counting" },
        { year: 2023, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Modular + parity + primes" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 22: Advanced Number Theory Applications
    // ═══════════════════════════════════════════════
    {
      id: "week22",
      week: 22,
      title: "Advanced Number Theory Applications",
      icon: "🔐",
      recap: `
        <h3>Fermat's Little Theorem</h3>
        <p>If <span class="math">p</span> prime and <span class="math">\\\\gcd(a,p)=1</span>: <span class="math">a^{p-1} \\\\equiv 1 \\\\pmod{p}</span></p>
        <h3>Euler's Totient Function</h3>
        <p><span class="math">\\\\varphi(n) = n \\\\prod_{p|n}(1-1/p)</span></p>
        <h3>Euler's Theorem</h3>
        <p>If <span class="math">\\\\gcd(a,n)=1</span>: <span class="math">a^{\\\\varphi(n)} \\\\equiv 1 \\\\pmod{n}</span></p>
        <h3>Chinese Remainder Theorem</h3>
        <p>If <span class="math">\\\\gcd(m,n)=1</span>, the system <span class="math">x \\\\equiv a \\\\pmod{m}</span>, <span class="math">x \\\\equiv b \\\\pmod{n}</span> has a unique solution mod <span class="math">mn</span>.</p>
      `,
      problems: [
        {
          id: "w22p1", difficulty: 1,
          statement: `Find <span class="math">\\\\varphi(12)</span>.`,
          answer: "4",
          solution: `<span class="math">12 = 2^2 \\\\times 3</span>. <span class="math">\\\\varphi(12)=12(1-1/2)(1-1/3)=12 \\\\times 1/2 \\\\times 2/3 = \\\\boxed{4}</span>.<br>(Coprime to 12 in 1–12: {1, 5, 7, 11}.)`
        },
        {
          id: "w22p2", difficulty: 1,
          statement: `Find the remainder when <span class="math">2^{10}</span> is divided by 11.`,
          answer: "1",
          solution: `11 is prime. By Fermat: <span class="math">2^{10} \\\\equiv \\\\boxed{1} \\\\pmod{11}</span>.`
        },
        {
          id: "w22p3", difficulty: 1,
          statement: `Find <span class="math">\\\\varphi(30)</span>.`,
          answer: "8",
          solution: `<span class="math">30 = 2 \\\\times 3 \\\\times 5</span>. <span class="math">\\\\varphi(30)=30(1/2)(2/3)(4/5) = \\\\boxed{8}</span>.`
        },
        {
          id: "w22p4", difficulty: 2,
          statement: `Find the remainder when <span class="math">3^{100}</span> is divided by 7.`,
          answer: "4",
          solution: `By Fermat: <span class="math">3^6 \\\\equiv 1 \\\\pmod{7}</span>. <span class="math">100 = 16 \\\\times 6 + 4</span>.<br><span class="math">3^{100} \\\\equiv 3^4 = 81 \\\\equiv \\\\boxed{4} \\\\pmod{7}</span>.`
        },
        {
          id: "w22p5", difficulty: 2,
          statement: `Find the last two digits of <span class="math">3^{40}</span>.`,
          answer: "01",
          solution: `<span class="math">\\\\varphi(100)=40</span>. By Euler: <span class="math">3^{40} \\\\equiv 1 \\\\pmod{100}</span>. Last two digits = <span class="math">\\\\boxed{01}</span>.`
        },
        {
          id: "w22p6", difficulty: 2,
          statement: `Find the remainder when <span class="math">7^{100}</span> is divided by 12.`,
          answer: "1",
          solution: `<span class="math">\\\\varphi(12)=4</span>. <span class="math">7^4 \\\\equiv 1 \\\\pmod{12}</span>. <span class="math">100 = 25 \\\\times 4</span>.<br><span class="math">7^{100} = (7^4)^{25} \\\\equiv 1 \\\\pmod{12}</span>. Answer: <span class="math">\\\\boxed{1}</span>.`
        },
        {
          id: "w22p7", difficulty: 2,
          statement: `Find the smallest positive integer <span class="math">x</span> such that <span class="math">x \\\\equiv 2 \\\\pmod{3}</span> and <span class="math">x \\\\equiv 3 \\\\pmod{5}</span>.`,
          answer: "8",
          solution: `<span class="math">x = 3k+2</span>. Then <span class="math">3k \\\\equiv 1 \\\\pmod{5} \\\\Rightarrow k \\\\equiv 2 \\\\pmod{5}</span>.<br><span class="math">x = 15j+8</span>. Smallest: <span class="math">\\\\boxed{8}</span>. Check: <span class="math">8 \\\\bmod 3 = 2</span> ✓, <span class="math">8 \\\\bmod 5 = 3</span> ✓.`
        },
        {
          id: "w22p8", difficulty: 3,
          statement: `Find the remainder when <span class="math">2^{2026}</span> is divided by 13.`,
          answer: "10",
          solution: `By Fermat: <span class="math">2^{12} \\\\equiv 1 \\\\pmod{13}</span>. <span class="math">2026 \\\\bmod 12 = 10</span>.<br><span class="math">2^{10} = 2^8 \\\\times 2^2 = 9 \\\\times 4 = 36 \\\\equiv \\\\boxed{10} \\\\pmod{13}</span>.`
        },
        {
          id: "w22p9", difficulty: 3,
          statement: `Find the number of positive integers <span class="math">n \\\\le 1000</span> such that <span class="math">\\\\gcd(n, 1000)=1</span>.`,
          answer: "400",
          solution: `This is <span class="math">\\\\varphi(1000)</span>. <span class="math">1000 = 2^3 \\\\times 5^3</span>.<br><span class="math">\\\\varphi(1000)=1000(1-1/2)(1-1/5)=1000 \\\\times 1/2 \\\\times 4/5 = \\\\boxed{400}</span>.`
        },
        {
          id: "w22p10", difficulty: 3,
          statement: `Find the smallest positive integer <span class="math">n</span> such that <span class="math">n \\\\equiv 1 \\\\pmod{4}</span>, <span class="math">n \\\\equiv 2 \\\\pmod{5}</span>, and <span class="math">n \\\\equiv 3 \\\\pmod{7}</span>.`,
          answer: "17",
          solution: `<span class="math">n=4a+1</span>. <span class="math">4a \\\\equiv 1 \\\\pmod{5} \\\\Rightarrow a \\\\equiv 4 \\\\pmod{5}</span>.<br><span class="math">n = 20b+17</span>. <span class="math">20b+17 \\\\equiv 3 \\\\pmod{7} \\\\Rightarrow 6b \\\\equiv 0 \\\\pmod{7} \\\\Rightarrow b \\\\equiv 0</span>.<br><span class="math">n = 140c+17</span>. Smallest: <span class="math">\\\\boxed{17}</span>.`
        }
      ],
      amcRefs: [
        { year: 2007, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Remainder of large power" },
        { year: 2010, contest: "AMC 10B", number: 17, difficulty: "Medium-Hard", topic: "Euler's totient counting" },
        { year: 2012, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Fermat's little theorem" },
        { year: 2014, contest: "AMC 10B", number: 20, difficulty: "Hard", topic: "Power mod composite" },
        { year: 2017, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "CRT-style problem" },
        { year: 2019, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Totient + divisor counting" },
        { year: 2023, contest: "AMC 10A", number: 19, difficulty: "Hard", topic: "Large exponent mod" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 23: Functional Equations & Clever Substitutions
    // ═══════════════════════════════════════════════
    {
      id: "week23",
      week: 23,
      title: "Functional Equations & Clever Substitutions",
      icon: "🔀",
      recap: `
        <h3>Common Types</h3>
        <ul>
          <li><span class="math">f(x)+f(1-x)=C</span>: pair up complementary inputs</li>
          <li><span class="math">f(x) \\\\cdot f(y) = f(x+y)</span>: exponential</li>
          <li><span class="math">f(xy) = f(x)+f(y)</span>: logarithmic</li>
          <li><span class="math">f(f(x))=x</span>: involution</li>
        </ul>
        <h3>Strategy</h3>
        <ul>
          <li>Substitute specific values: <span class="math">x=0, x=1, y=0, y=x</span></li>
          <li>Substitute complementary values to get two equations</li>
        </ul>
        <h3>Clever Substitutions</h3>
        <ul>
          <li><span class="math">u = x+1/x</span> to simplify <span class="math">x</span> and <span class="math">1/x</span> expressions</li>
          <li>Rationalize: multiply by conjugate for square roots</li>
        </ul>
      `,
      problems: [
        {
          id: "w23p1", difficulty: 1,
          statement: `If <span class="math">f(x) = 2x-3</span>, find <span class="math">f(f(4))</span>.`,
          answer: "7",
          solution: `<span class="math">f(4)=5</span>. <span class="math">f(f(4))=f(5)=2(5)-3=\\\\boxed{7}</span>.`
        },
        {
          id: "w23p2", difficulty: 1,
          statement: `If <span class="math">f(x)+f(-x)=x^2</span> for all <span class="math">x</span>, and <span class="math">f(3)=10</span>, find <span class="math">f(-3)</span>.`,
          answer: "−1",
          solution: `<span class="math">f(3)+f(-3)=9 \\\\Rightarrow 10+f(-3)=9 \\\\Rightarrow f(-3)=\\\\boxed{-1}</span>.`
        },
        {
          id: "w23p3", difficulty: 1,
          statement: `If <span class="math">x+1/x=5</span>, find <span class="math">x^2+1/x^2</span>.`,
          answer: "23",
          solution: `<span class="math">(x+1/x)^2 = x^2+2+1/x^2 = 25</span>. So <span class="math">x^2+1/x^2 = \\\\boxed{23}</span>.`
        },
        {
          id: "w23p4", difficulty: 2,
          statement: `If <span class="math">f(x)+2f(1/x)=3x</span> for all <span class="math">x \\\\ne 0</span>, find <span class="math">f(2)</span>.`,
          answer: "−1",
          solution: `<span class="math">x=2</span>: <span class="math">f(2)+2f(1/2)=6</span> … (i)<br><span class="math">x=1/2</span>: <span class="math">f(1/2)+2f(2)=3/2</span> … (ii)<br>From (ii): <span class="math">f(1/2)=3/2-2f(2)</span>. Sub into (i):<br><span class="math">f(2)+3-4f(2)=6 \\\\Rightarrow f(2)=\\\\boxed{-1}</span>.`
        },
        {
          id: "w23p5", difficulty: 2,
          statement: `If <span class="math">x+1/x=3</span>, find <span class="math">x^3+1/x^3</span>.`,
          answer: "18",
          solution: `<span class="math">x^2+1/x^2 = 9-2 = 7</span>.<br><span class="math">x^3+1/x^3 = (x+1/x)(x^2-1+1/x^2) = 3(7-1) = \\\\boxed{18}</span>.`
        },
        {
          id: "w23p6", difficulty: 2,
          statement: `A function satisfies <span class="math">f(1)=1</span> and <span class="math">f(n)=f(n-1)+2n-1</span>. Find <span class="math">f(10)</span>.`,
          answer: "100",
          solution: `Telescoping: <span class="math">f(10)=1+\\\\sum_{k=2}^{10}(2k-1) = 1+99 = 100</span>.<br>(Or recognize <span class="math">f(n)=n^2</span>.) Answer: <span class="math">\\\\boxed{100}</span>.`
        },
        {
          id: "w23p7", difficulty: 2,
          statement: `Simplify: <span class="math">\\\\frac{1}{1+\\\\sqrt{2}}+\\\\frac{1}{\\\\sqrt{2}+\\\\sqrt{3}}+\\\\cdots+\\\\frac{1}{\\\\sqrt{99}+\\\\sqrt{100}}</span>.`,
          answer: "9",
          solution: `Rationalize each: <span class="math">\\\\frac{1}{\\\\sqrt{k}+\\\\sqrt{k+1}} = \\\\sqrt{k+1}-\\\\sqrt{k}</span>.<br>Telescoping: <span class="math">\\\\sqrt{100}-\\\\sqrt{1} = 10-1 = \\\\boxed{9}</span>.`
        },
        {
          id: "w23p8", difficulty: 3,
          statement: `<span class="math">f(x)+f(1-x)=5</span> for all real <span class="math">x</span>. Find <span class="math">f(1/2026)+f(2/2026)+\\\\cdots+f(2025/2026)</span>.`,
          answer: "10125/2",
          solution: `Pair: <span class="math">f(k/2026)+f((2026-k)/2026)=5</span>. That's 1012 pairs.<br>Middle term <span class="math">k=1013</span>: <span class="math">f(1/2) = 5/2</span>.<br>Total = <span class="math">1012 \\\\times 5 + 5/2 = \\\\boxed{10125/2}</span>.`
        },
        {
          id: "w23p9", difficulty: 3,
          statement: `If <span class="math">f(xy)=f(x)+f(y)</span> for all positive reals, <span class="math">f(2)=a, f(3)=b</span>. Find <span class="math">f(72)</span>.`,
          answer: "3a + 2b",
          solution: `<span class="math">f(72)=f(8 \\\\times 9)=f(2^3)+f(3^2)=3f(2)+2f(3)=\\\\boxed{3a+2b}</span>.`
        },
        {
          id: "w23p10", difficulty: 3,
          statement: `If <span class="math">x^2+y^2=10</span> and <span class="math">x+y=4</span>, find <span class="math">x^4+y^4</span>.`,
          answer: "82",
          solution: `From <span class="math">(x+y)^2=16</span>: <span class="math">xy=3</span>.<br><span class="math">x^4+y^4 = (x^2+y^2)^2 - 2(xy)^2 = 100-18 = \\\\boxed{82}</span>.`
        }
      ],
      amcRefs: [
        { year: 2004, contest: "AMC 10A", number: 16, difficulty: "Medium", topic: "Substitution u = x + 1/x" },
        { year: 2008, contest: "AMC 10A", number: 18, difficulty: "Medium-Hard", topic: "Functional equation with pairing" },
        { year: 2011, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Telescoping after rationalization" },
        { year: 2014, contest: "AMC 10A", number: 18, difficulty: "Hard", topic: "Recursive function + pattern" },
        { year: 2017, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "f(xy) = f(x) + f(y) type" },
        { year: 2019, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Functional equation solve" },
        { year: 2022, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Clever substitution" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 24: Hard Geometry Configurations
    // ═══════════════════════════════════════════════
    {
      id: "week24",
      week: 24,
      title: "Hard Geometry Configurations",
      icon: "📐",
      recap: `
        <h3>Key Strategies for Hard Geometry</h3>
        <ul>
          <li><strong>Auxiliary lines:</strong> Extend sides, drop perpendiculars, connect midpoints, draw radii</li>
          <li><strong>Similar triangles:</strong> AA similarity is the most common tool</li>
          <li><strong>Area two ways:</strong> Compute same area with different base-height</li>
          <li><strong>Coordinates:</strong> When the figure is messy</li>
        </ul>
        <h3>Special Facts</h3>
        <ul>
          <li>Median to hypotenuse = half the hypotenuse</li>
          <li>Altitude to hypotenuse creates two similar sub-triangles</li>
          <li>Centroid divides medians 2:1 from vertex</li>
        </ul>
      `,
      problems: [
        {
          id: "w24p1", difficulty: 1,
          statement: `In right triangle ABC (right angle at C), legs <span class="math">CA=6, CB=8</span>. Find the median from C to hypotenuse AB.`,
          answer: "5",
          solution: `<span class="math">AB=10</span>. Median to hypotenuse = half the hypotenuse = <span class="math">\\\\boxed{5}</span>.`
        },
        {
          id: "w24p2", difficulty: 1,
          statement: `The median from A has length 12. The centroid G divides it in ratio 2:1. Find AG.`,
          answer: "8",
          solution: `<span class="math">AG = \\\\frac{2}{3} \\\\times 12 = \\\\boxed{8}</span>.`
        },
        {
          id: "w24p3", difficulty: 1,
          statement: `In right triangle ABC (right angle at C), <span class="math">AC=6, BC=8</span>. The altitude from C meets AB at D. Find CD.`,
          answer: "24/5",
          solution: `Area = 24. <span class="math">24 = \\\\frac{1}{2}(10)(CD) \\\\Rightarrow CD = \\\\boxed{24/5 = 4.8}</span>.`
        },
        {
          id: "w24p4", difficulty: 2,
          statement: `In right triangle ABC, altitude from C hits AB at D. <span class="math">AD=4, DB=9</span>. Find AC, BC, CD.`,
          answer: "CD=6, AC=2√13, BC=3√13",
          solution: `<span class="math">CD^2 = 4 \\\\times 9 = 36 \\\\Rightarrow CD=6</span>.<br><span class="math">AC^2 = 4 \\\\times 13 = 52 \\\\Rightarrow AC=2\\\\sqrt{13}</span>.<br><span class="math">BC^2 = 9 \\\\times 13 \\\\Rightarrow BC=\\\\boxed{3\\\\sqrt{13}}</span>.`
        },
        {
          id: "w24p5", difficulty: 2,
          statement: `Trapezoid ABCD has <span class="math">AB \\\\parallel CD</span>, <span class="math">AB=12, CD=4</span>. Diagonals intersect at P. Find <span class="math">AP/PC</span>.`,
          answer: "3",
          solution: `<span class="math">\\\\triangle APB \\\\sim \\\\triangle CPD</span> (AA). Scale = <span class="math">12/4=3</span>.<br><span class="math">AP/PC = \\\\boxed{3}</span>.`
        },
        {
          id: "w24p6", difficulty: 2,
          statement: `Isosceles triangle <span class="math">AB=AC=10, BC=12</span>. Find the inradius.`,
          answer: "3",
          solution: `<span class="math">s=16</span>. Heron's: Area = <span class="math">\\\\sqrt{16 \\\\times 6 \\\\times 6 \\\\times 4}=48</span>. <span class="math">r=48/16=\\\\boxed{3}</span>.`
        },
        {
          id: "w24p7", difficulty: 2,
          statement: `Triangle ABC: <span class="math">AB=15, BC=13, CA=14</span>. Altitude from A meets BC at H. Find BH.`,
          answer: "99/13",
          solution: `Let <span class="math">BH=x</span>. <span class="math">225-x^2 = 196-(13-x)^2</span>.<br>Solving: <span class="math">225 = 27+26x \\\\Rightarrow x = \\\\boxed{99/13}</span>.`
        },
        {
          id: "w24p8", difficulty: 3,
          statement: `DE <span class="math">\\\\parallel</span> BC in triangle ABC. Area of △ADE = 16, area of trapezoid BCED = 20. Find <span class="math">AD/DB</span>.`,
          answer: "2",
          solution: `Area(ABC) = 36. <span class="math">k^2 = 16/36 = 4/9 \\\\Rightarrow k = 2/3</span>.<br><span class="math">AD/AB = 2/3 \\\\Rightarrow AD/DB = \\\\boxed{2}</span>.`
        },
        {
          id: "w24p9", difficulty: 3,
          statement: `Square ABCD has side 6. E on BC with <span class="math">BE=2</span>, F on CD with <span class="math">CF=2</span>. Find area of triangle AEF.`,
          answer: "14",
          solution: `<span class="math">A=(0,0), E=(6,2), F=(4,6)</span>.<br>Shoelace: <span class="math">\\\\frac{1}{2}|0+36-8| = \\\\frac{28}{2} = \\\\boxed{14}</span>.`
        },
        {
          id: "w24p10", difficulty: 3,
          statement: `Triangle ABC: <span class="math">AB=7, BC=8, CA=9</span>. Angle bisector from B meets AC at D. Find <span class="math">BI/ID</span> where I is the incenter.`,
          answer: "5/3",
          solution: `Known result: <span class="math">BI/ID = (AB+BC)/AC = (7+8)/9 = \\\\boxed{5/3}</span>.`
        }
      ],
      amcRefs: [
        { year: 2005, contest: "AMC 10B", number: 19, difficulty: "Medium-Hard", topic: "Altitude in right triangle" },
        { year: 2008, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Similar triangles in trapezoid" },
        { year: 2011, contest: "AMC 10B", number: 20, difficulty: "Hard", topic: "Area ratio with parallel lines" },
        { year: 2014, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Auxiliary lines + similar triangles" },
        { year: 2016, contest: "AMC 10B", number: 19, difficulty: "Hard", topic: "Cevians and area" },
        { year: 2019, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Incenter / bisector properties" },
        { year: 2023, contest: "AMC 10A", number: 20, difficulty: "Hard", topic: "Multi-step triangle geometry" }
      ]
    },

    // ═══════════════════════════════════════════════
    // WEEK 25: Test Strategy, Common Traps & Speed Techniques
    // ═══════════════════════════════════════════════
    {
      id: "week25",
      week: 25,
      title: "Test Strategy, Traps & Speed Techniques",
      icon: "⏱️",
      recap: `
        <h3>Time Management (75 min, 25 problems)</h3>
        <ul>
          <li>Problems 1–10: ≤ 2 min each — get them ALL right</li>
          <li>Problems 11–18: ≤ 4 min each — where AIME qualifiers earn their score</li>
          <li>Problems 19–25: ≤ 6 min each — attempt only if you see an approach</li>
        </ul>
        <h3>Scoring</h3>
        <p>6 pts correct, 1.5 pts blank, 0 pts wrong. Only guess when you can eliminate ≥ 2 choices.</p>
        <h3>Common Traps</h3>
        <ul>
          <li><strong>Off-by-one:</strong> count = last − first + 1</li>
          <li><strong>Leading digit ≠ 0</strong></li>
          <li><strong>Wrong variable:</strong> Always re-read what's asked</li>
          <li><strong>Sign errors</strong> with negatives</li>
        </ul>
        <h3>Speed Techniques</h3>
        <ul>
          <li>Estimate before computing</li>
          <li>Parity / mod check to eliminate choices</li>
          <li>Backsolve from answer choices</li>
        </ul>
      `,
      problems: [
        {
          id: "w25p1", difficulty: 1,
          statement: `How many integers from 1 to 100 inclusive are divisible by 3 or 5?<br><em>TRAP: Forgetting to subtract the overlap.</em>`,
          answer: "47",
          solution: `<span class="math">\\\\lfloor 100/3 \\\\rfloor + \\\\lfloor 100/5 \\\\rfloor - \\\\lfloor 100/15 \\\\rfloor = 33+20-6 = \\\\boxed{47}</span>.`
        },
        {
          id: "w25p2", difficulty: 1,
          statement: `The average of five numbers is 20. Four of them are 15, 18, 22, 25. What is the fifth?<br><em>TRAP: Computing 20 − average of four instead of using the total.</em>`,
          answer: "20",
          solution: `Sum = <span class="math">5 \\\\times 20 = 100</span>. Fifth = <span class="math">100 - 80 = \\\\boxed{20}</span>.`
        },
        {
          id: "w25p3", difficulty: 1,
          statement: `A square has area 50. What is its perimeter?<br><em>TRAP: Dividing area by 4 as if it were perimeter.</em>`,
          answer: "20√2",
          solution: `Side = <span class="math">\\\\sqrt{50} = 5\\\\sqrt{2}</span>. Perimeter = <span class="math">4 \\\\times 5\\\\sqrt{2} = \\\\boxed{20\\\\sqrt{2}}</span>.`
        },
        {
          id: "w25p4", difficulty: 2,
          statement: `How many three-digit positive integers have all digits different?<br><em>TRAP: Forgetting that the first digit can't be 0.</em>`,
          answer: "648",
          solution: `First digit: 9 choices (1–9). Second: 9 (0–9 minus first). Third: 8.<br><span class="math">9 \\\\times 9 \\\\times 8 = \\\\boxed{648}</span>.`
        },
        {
          id: "w25p5", difficulty: 2,
          statement: `The product of two consecutive positive integers is 2550. What is the larger integer?<br><em>TRAP: Giving the smaller root.</em>`,
          answer: "51",
          solution: `<span class="math">\\\\sqrt{2550} \\\\approx 50.5</span>. Check: <span class="math">50 \\\\times 51 = 2550</span> ✓. The LARGER is <span class="math">\\\\boxed{51}</span>.`
        },
        {
          id: "w25p6", difficulty: 2,
          statement: `What is the sum of the digits of <span class="math">10^{20} - 46</span>?<br><em>TRAP: Miscounting the number of 9s.</em>`,
          answer: "171",
          solution: `<span class="math">10^{20}-46 = \\\\underbrace{99\\\\ldots9}_{18}54</span>.<br>Digit sum = <span class="math">18 \\\\times 9 + 5 + 4 = 162+9 = \\\\boxed{171}</span>.`
        },
        {
          id: "w25p7", difficulty: 2,
          statement: `If <span class="math">x^2-5x+6=0</span>, what is <span class="math">x^3-5x^2+6x+1</span>?<br><em>TRAP: Solving for x (slow). SPEED: Use the original equation.</em>`,
          answer: "1",
          solution: `Since <span class="math">x^2 = 5x-6</span>: <span class="math">x^3 = 5x^2-6x</span>.<br><span class="math">x^3-5x^2+6x+1 = (5x^2-6x)-5x^2+6x+1 = \\\\boxed{1}</span>.`
        },
        {
          id: "w25p8", difficulty: 3,
          statement: `A jar has 10 red and 10 blue marbles. Draw 3. What's the probability of getting more red than blue?<br><em>TRAP: Forgetting the 2R-1B case.</em>`,
          answer: "1/2",
          solution: `By symmetry, P(more red) = P(more blue). Since 3 is odd, one must dominate.<br>P(more red) = <span class="math">\\\\boxed{1/2}</span>.`
        },
        {
          id: "w25p9", difficulty: 3,
          statement: `How many integers <span class="math">n</span> with <span class="math">1 \\\\le n \\\\le 2026</span> satisfy <span class="math">n^2 \\\\equiv 1 \\\\pmod{12}</span>?<br><em>TRAP: Missing solutions beyond <span class="math">n \\\\equiv 1 \\\\pmod{12}</span>.</em>`,
          answer: "675",
          solution: `<span class="math">n^2 \\\\equiv 1 \\\\pmod{12}</span> when <span class="math">n \\\\equiv 1, 5, 7, 11 \\\\pmod{12}</span>. 4 per period of 12.<br><span class="math">2026 = 168 \\\\times 12 + 10</span>. Full: <span class="math">672</span>. Remainder (residues 1–10): 1, 5, 7 match → 3.<br>Total: <span class="math">\\\\boxed{675}</span>.`
        },
        {
          id: "w25p10", difficulty: 3,
          statement: `Triangle ABC: <span class="math">AB=5, BC=7, CA=8</span>. Find angle B to the nearest degree.<br><em>TRAP: Using the wrong sides in law of cosines.</em>`,
          answer: "82°",
          solution: `Angle B is opposite <span class="math">b = CA = 8</span>.<br><span class="math">\\\\cos B = \\\\frac{25+49-64}{2(5)(7)} = \\\\frac{10}{70} = \\\\frac{1}{7}</span>.<br><span class="math">B = \\\\arccos(1/7) \\\\approx \\\\boxed{82°}</span>.`
        }
      ],
      amcRefs: [
        { year: 2003, contest: "AMC 10A", number: 10, difficulty: "Easy-Medium", topic: "Off-by-one counting" },
        { year: 2007, contest: "AMC 10A", number: 12, difficulty: "Medium", topic: "Misreading 'at least' vs 'exactly'" },
        { year: 2010, contest: "AMC 10B", number: 14, difficulty: "Medium", topic: "Sign error in Vieta's" },
        { year: 2013, contest: "AMC 10A", number: 15, difficulty: "Medium", topic: "Computing wrong variable" },
        { year: 2016, contest: "AMC 10A", number: 14, difficulty: "Medium", topic: "Forgetting leading digit ≠ 0" },
        { year: 2019, contest: "AMC 10A", number: 15, difficulty: "Medium-Hard", topic: "Symmetry shortcut missed" },
        { year: 2022, contest: "AMC 10A", number: 16, difficulty: "Hard", topic: "Missing modular solutions" }
      ]
    }
  ]
});
