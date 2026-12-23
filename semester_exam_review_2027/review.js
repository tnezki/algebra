/* Algebra 1 interactive review. Static, server-free, no accounts or grades. */
(function () {
  'use strict';
  const CONTENT = window.Alg1SemesterReviewData;
  if (!CONTENT) return;
  const keys = ['3.1','3.2','3.3','4a.1','4a.2','4a.3'];
  const slug = lg => 'lg_' + lg.replace('.','_') + '.html';
  const baseKey = 'alg1-2027-semester-review-';
  const el = (tag, cls, text) => { const out=document.createElement(tag); if(cls)out.className=cls; if(text!==undefined)out.textContent=text; return out; };
  const esc = x => String(x).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const saved = fid => { try { return localStorage.getItem(baseKey + fid) === '1'; } catch(e) { return false; } };
  const save = (fid,yes) => { try{ if(yes)localStorage.setItem(baseKey+fid,'1'); else localStorage.removeItem(baseKey+fid); }catch(e){} };
  const typeset = (...nodes) => {
    if(!window.MathJax?.typesetPromise)return Promise.resolve();
    const ready=window.MathJax.startup?.promise||Promise.resolve();
    return ready.then(()=>window.MathJax.typesetPromise(nodes.filter(Boolean))).catch(err => console.warn('Math display:',err));
  };
  const math = tex => '\\(' + tex + '\\)';
  const ASSESSMENT_OVERRIDES = {"LG31-P-L1-01":{"example_html":"<p>Simplify the expression.</p><p class=\"bk-display-math\">\\[s^{3}\\cdot s^{3}\\]</p>","yti_html":"<p>Simplify the expression.</p><p class=\"bk-display-math\">\\[y^{4}\\cdot y^{4}\\]</p>","stages":[{"action":"Expand each power as repeated multiplication.","work":"(s\\cdot s\\cdot s)(s\\cdot s\\cdot s)"},{"action":"Count the factors of the common base.","work":"s^{3+3}"},{"action":"Add the exponents; do not multiply them.","work":"\\boxed{s^6}\\qquad a^m a^n=a^{m+n}"}],"yti_answer":"\\(\\boxed{y^8}\\)"},"LG31-P-L1-03":{"example_html":"<p>Simplify the expression. Assume the variable is nonzero.</p><p class=\"bk-display-math\">\\[\\frac{s^{6}}{s^{4}}\\]</p>","yti_html":"<p>Simplify the expression. Assume the variable is nonzero.</p><p class=\"bk-display-math\">\\[\\frac{w^{9}}{w^{6}}\\]</p>","stages":[{"action":"Expand numerator and denominator into repeated factors.","work":"\\frac{s\\cdot s\\cdot s\\cdot s\\cdot s\\cdot s}{s\\cdot s\\cdot s\\cdot s}"},{"action":"Cancel four matching nonzero factors.","work":"s^{6-4}"},{"action":"Simplify the power.","work":"\\boxed{s^2}"}],"yti_answer":"\\(\\boxed{w^3}\\)"},"LG31-P-L1-04":{"example_html":"<p>Simplify the expression.</p><p class=\"bk-display-math\">\\[(p^{3})^{5}\\]</p>","yti_html":"<p>Simplify the expression.</p><p class=\"bk-display-math\">\\[(z^{4})^{5}\\]</p>","stages":[{"action":"Multiply the inner and outer exponents.","work":"p^{3\\cdot5}"},{"action":"Calculate the product.","work":"\\boxed{p^{15}}"}]},"LG31-P-L2-04":{"example_html":"<p>Rewrite the expression with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[5m^{-4}s^{4}\\]</p>","yti_html":"<p>Rewrite the expression with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[6t^{-4}p^{3}\\]</p>","stages":[{"action":"Rewrite the factor with a negative exponent as a reciprocal.","work":"5\\cdot\\frac1{m^4}\\cdot s^4"},{"action":"Write the product as one fraction.","work":"\\boxed{\\frac{5s^4}{m^4}}"}]},"LG31-P-L3-02":{"example_html":"<p>Simplify completely with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{(2w^{2}m^{-4})^3\\cdot w^{-3}m^{5}}{w^{4}m}\\]</p>","yti_html":"<p>Simplify completely with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{(4t^{5}w^{-4})^3\\cdot t^{-3}w^{5}}{2t^{4}w^{3}}\\]</p>","stages":[{"action":"Apply the outer cube to the coefficient and both variables.","work":"\\frac{8w^6m^{-12}\\cdot w^{-3}m^5}{w^4m}"},{"action":"Combine powers of w and m in the numerator.","work":"\\frac{8w^3m^{-7}}{w^4m}"},{"action":"Subtract exponents when dividing like bases.","work":"8w^{-1}m^{-8}"},{"action":"Rewrite negative exponents as positive powers in the denominator.","work":"\\boxed{\\frac{8}{wm^8}}"}]},"LG31-P-L2-02":{"example_html":"<p>Simplify the expression.</p><p class=\"bk-display-math\">\\[(3u^4)^3\\]</p>","yti_html":"<p>Simplify the expression.</p><p class=\"bk-display-math\">\\[(3c^3)^3\\]</p>","stages":[{"action":"Apply the power-of-a-product rule to both factors.","work":"(3u^4)^3=3^3(u^4)^3"},{"action":"Multiply the exponents on the variable.","work":"3^3u^{4\\cdot3}"},{"action":"Calculate the powers and write the answer.","work":"\\boxed{27u^{12}}"}]},"LG31-P-L3-01":{"example_html":"<p>Simplify completely with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{9v^{3}n^{-3}\\cdot3v^{2}n^{2}}{9v^{2}n^{4}}\\]</p>","yti_html":"<p>Simplify completely with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{4z^{5}a^{-4}\\cdot2z^{5}a^{3}}{4z^{4}a}\\]</p>","stages":[{"action":"Multiply the coefficients in the numerator.","work":"\\frac{27v^3v^2n^{-3}n^2}{9v^2n^4}"},{"action":"Combine matching bases in the numerator.","work":"\\frac{27v^5n^{-1}}{9v^2n^4}"},{"action":"Divide numerator and denominator coefficients by 9.","work":"\\frac{3v^5n^{-1}}{v^2n^4}"},{"action":"Subtract the exponents of matching bases.","work":"3v^{5-2}n^{-1-4}"},{"action":"Simplify both exponents.","work":"3v^3n^{-5}"},{"action":"Rewrite with positive exponents only.","work":"\\boxed{\\frac{3v^3}{n^5}}"}],"yti_answer":"\\(\\boxed{\\frac{2z^6}{a^2}}\\)"},"LG31-P-L3-03":{"example_html":"<p>Simplify completely with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{(3u^{-3}y^{2})^2}{9u^{-2}y^{3}}\\]</p>","yti_html":"<p>Simplify completely with positive exponents only. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{(5b^{-4}x^{6})^2}{25b^{-3}x^{3}}\\]</p>","stages":[{"action":"Square the coefficient and multiply each exponent in the numerator by two.","work":"\\frac{9u^{-6}y^4}{9u^{-2}y^3}"},{"action":"Divide matching bases: subtract denominator exponents.","work":"u^{-4}y"},{"action":"Move the negative exponent to the denominator.","work":"\\boxed{\\frac{y}{u^4}}"}],"yti_answer":"\\(\\boxed{\\frac{x^9}{b^5}}\\)"},"LG32-P-L1-01":{"example_html":"<p>Multiply and simplify.</p><p class=\"bk-display-math\">\\[6w\\left(2 w + 6\\right)\\]</p>","yti_html":"<p>Multiply and simplify.</p><p class=\"bk-display-math\">\\[7x\\left(7 x + 4\\right)\\]</p>","stages":[{"action":"Distribute 6w to both terms.","work":"(6w)(2w)+(6w)(6)"},{"action":"Simplify each product.","work":"12w^2+36w"},{"action":"Check for like terms. The powers are different, so none combine.","work":"\\boxed{12w^2+36w}"}]},"LG32-P-L1-02":{"example_html":"<p>Multiply and simplify.</p><p class=\"bk-display-math\">\\[-6c\\left(7 c - 3\\right)\\]</p>","yti_html":"<p>Multiply and simplify.</p><p class=\"bk-display-math\">\\[-8m\\left(8 m - 5\\right)\\]</p>","stages":[{"action":"Distribute -6c to both terms. Keep both signs.","work":"(-6c)(7c)+(-6c)(-3)"},{"action":"Multiply each pair, including the negative signs.","work":"-42c^2+18c"},{"action":"Check for like terms. These terms have different powers, so none combine.","work":"\\boxed{-42c^2+18c}"}]},"LG32-P-L1-05":{"example_html":"<p>Multiply and simplify.</p><p class=\"bk-display-math\">\\[3 n\\left(n + 2\\right) - 7 n^{2}\\]</p>","yti_html":"<p>Multiply and simplify.</p><p class=\"bk-display-math\">\\[2 z\\left(z + 6\\right) - 6 z^{2}\\]</p>","stages":[{"action":"Distribute 3n across the parentheses. Copy the remaining term.","work":"3n^2+6n-7n^2"},{"action":"Collect the like terms involving n squared.","work":"(3-7)n^2+6n"},{"action":"Combine the like terms.","work":"\\boxed{-4n^2+6n}"}]},"LG32-P-L2-01":{"example_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(y + 4\\right)\\left(y + 5\\right)\\]</p>","yti_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(p + 3\\right)\\left(p + 5\\right)\\]</p>","stages":[{"action":"Set up the generic rectangle. Put one factor on the left and the other across the top.","work":"(y+4)(y+5)"},{"action":"Multiply each top term by the first row label. Fill the first row.","work":"y^{2},\\ 5y"},{"action":"Multiply each top term by the second row label. Fill the second row.","work":"4y,\\ 20"},{"action":"Write all rectangle cell products as a sum. Do not combine yet.","work":"y^2+5y+4y+20"},{"action":"Combine like terms to simplify the final expression.","work":"\\boxed{y^2+9y+20}"}]},"LG32-P-L2-02":{"example_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(s - 4\\right)\\left(s + 3\\right)\\]</p>","yti_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(a - 7\\right)\\left(a + 6\\right)\\]</p>","stages":[{"action":"Set up the generic rectangle. Put one factor on the left and the other across the top.","work":"(s-4)(s+3)"},{"action":"Multiply each top term by the first row label. Fill the first row.","work":"s^{2},\\ 3s"},{"action":"Multiply each top term by the second row label. Fill the second row.","work":"-4s,\\ -12"},{"action":"Write all rectangle cell products as a sum. Do not combine yet.","work":"s^2+3s-4s-12"},{"action":"Combine like terms to simplify the final expression.","work":"\\boxed{s^2-s-12}"}]},"LG32-P-L2-03":{"example_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(8 b - 4\\right)\\left(7 b + 5\\right)\\]</p>","yti_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(4 c - 3\\right)\\left(7 c + 7\\right)\\]</p>","stages":[{"action":"Set up the generic rectangle. Put one factor on the left and the other across the top.","work":"(8b-4)(7b+5)"},{"action":"Multiply each top term by the first row label. Fill the first row.","work":"56b^{2},\\ 40b"},{"action":"Multiply each top term by the second row label. Fill the second row.","work":"-28b,\\ -20"},{"action":"Write all rectangle cell products as a sum. Do not combine yet.","work":"56b^2+40b-28b-20"},{"action":"Combine like terms to simplify the final expression.","work":"\\boxed{56b^2+12b-20}"}]},"LG32-P-L2-04":{"example_html":"<p>Multiply and simplify using a generic rectangle. What happens to the middle terms?</p><p class=\"bk-display-math\">\\[\\left(4 w - 3\\right)\\left(4 w + 3\\right)\\]</p>","yti_html":"<p>Multiply and simplify using a generic rectangle. What happens to the middle terms?</p><p class=\"bk-display-math\">\\[\\left(6 x - 2\\right)\\left(6 x + 2\\right)\\]</p>","stages":[{"action":"Set up the generic rectangle. Put one factor on the left and the other across the top.","work":"(4w-3)(4w+3)"},{"action":"Multiply each top term by the first row label. Fill the first row.","work":"16w^{2},\\ 12w"},{"action":"Multiply each top term by the second row label. Fill the second row.","work":"-12w,\\ -9"},{"action":"Write all rectangle cell products as a sum. Do not combine yet.","work":"16w^2+12w-12w-9"},{"action":"Combine like terms to simplify the final expression.","work":"\\boxed{16w^2-9}"}]},"LG32-P-L3-01":{"example_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(6 x - 8\\right)\\left(6 x^{2} + 2 x - 5\\right)\\]</p>","yti_html":"<p>Multiply and simplify using a generic rectangle.</p><p class=\"bk-display-math\">\\[\\left(2 y - 8\\right)\\left(4 y^{2} + 7 y - 4\\right)\\]</p>","stages":[{"action":"Set up the generic rectangle. Put one factor on the left and the other across the top.","work":"(6x-8)(6x^2+2x-5)"},{"action":"Multiply each top term by the first row label. Fill the first row.","work":"36x^{3},\\ 12x^{2},\\ -30x"},{"action":"Multiply each top term by the second row label. Fill the second row.","work":"-48x^{2},\\ -16x,\\ 40"},{"action":"Write all rectangle cell products as a sum. Do not combine yet.","work":"36x^3+12x^2-30x-48x^2-16x+40"},{"action":"Combine like terms to simplify the final expression.","work":"\\boxed{36x^3-36x^2-46x+40}"}]},"LG33-P-L1-02":{"example_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[4\\left(x+6\\right)=24\\]</p>","yti_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[9\\left(x+7\\right)=135\\]</p>","stages":[{"action":"Distribute 4 across the parentheses.","work":"4x+24=24"},{"action":"Check for like terms on either side. There are none to combine.","work":"4x+24=24"},{"action":"Subtract 24 from both sides.","work":"4x=0"},{"action":"Divide both sides by 4.","work":"\\boxed{x=0}"}]},"LG33-P-L1-05":{"example_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[9x-2=7x-8\\]</p>","yti_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[7x-4=4x+26\\]</p>","stages":[{"action":"Subtract 7x from both sides.","work":"2x-2=-8"},{"action":"Add 2 to both sides.","work":"2x=-6"},{"action":"Divide both sides by 2.","work":"\\boxed{x=-3}"}]},"LG33-P-L1-07":{"example_html":"<p>Solve P = 2l + 2w for w. Then find w when P = 44 and l = 12.</p>","yti_html":"<p>Solve P = 2l + 2w for w. Then find w when P = 48 and l = 16.</p>","stages":[{"action":"Isolate the term with w.","work":"P-2l=2w"},{"action":"Divide by 2 to solve for w.","work":"w=\\frac{P-2l}{2}"},{"action":"Substitute the given values.","work":"w=\\frac{44-2(12)}2=\\boxed{10}"}],"yti_answer":"\\(w=\\dfrac{P-2l}{2}=8\\)"},"LG33-P-L2-06":{"example_html":"<p>Solve the absolute-value equation. Give all solutions.</p><p class=\"bk-display-math\">\\[\\left|x-6\\right|=7\\]</p>","yti_html":"<p>Solve the absolute-value equation. Give all solutions.</p><p class=\"bk-display-math\">\\[\\left|x+12\\right|=3\\]</p>","stages":[{"action":"Split absolute value into +7 and -7 cases.","work":"\\begin{cases}x-6=7\\\\x-6=-7\\end{cases}"},{"action":"Add 6 to both sides of each equation.","work":"\\boxed{x=13\\ \\text{or}\\ x=-1}"}]},"LG33-P-L3-02":{"example_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[\\frac{1}{2}x-4=\\frac{5}{4}x-1\\]</p>","yti_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[\\frac{2}{4}x-9=\\frac{2}{6}x-13\\]</p>","stages":[{"action":"Subtract one-half x from both sides.","work":"-4=\\frac34x-1"},{"action":"Add 1 to both sides.","work":"-3=\\frac34x"},{"action":"Multiply both sides by 4/3.","work":"\\boxed{x=-4}"}]},"LG33-P-L2-01":{"example_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[9\\left(6x-6\\right)+2=-106\\]</p>","yti_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[7\\left(9x-9\\right)+6=-309\\]</p>","stages":[{"action":"Distribute 9 to both terms.","work":"54x-54+2=-106"},{"action":"Combine the constants on the left.","work":"54x-52=-106"},{"action":"Add 52 to both sides.","work":"54x=-54"},{"action":"Divide both sides by 54.","work":"\\boxed{x=-1}"}]},"LG33-P-L2-02":{"example_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[5\\left(x+7\\right)+5=2x+31\\]</p>","yti_html":"<p>Solve the equation.</p><p class=\"bk-display-math\">\\[7\\left(x+4\\right)+9=2x+22\\]</p>","stages":[{"action":"Distribute 5 through the parentheses.","work":"5x+35+5=2x+31"},{"action":"Combine like terms on the left.","work":"5x+40=2x+31"},{"action":"Subtract 2x from both sides.","work":"3x+40=31"},{"action":"Subtract 40 from both sides.","work":"3x=-9"},{"action":"Divide by 3.","work":"\\boxed{x=-3}"}]},"LG33-P-L2-07":{"example_html":"<p>Solve for y.</p><p class=\"bk-display-math\">\\[-6x+9y=8\\]</p>","yti_html":"<p>Solve for y.</p><p class=\"bk-display-math\">\\[3x+9y=-17\\]</p>","stages":[{"action":"Add 6x to both sides to isolate the y term.","work":"9y=6x+8"},{"action":"Divide every term by 9.","work":"y=\\frac{6x+8}{9}"},{"action":"Simplify each coefficient.","work":"\\boxed{y=\\frac23x+\\frac89}"}],"yti_answer":"\\(\\boxed{y=-\\frac13x-\\frac{17}{9}}\\)."},"LG4A1-P-L1-01":{"example_html":"<p>Determine whether this relationship is linear. Find its slope and starting value.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(-2\\)</td><td>\\(0\\)</td><td>\\(3\\)</td><td>\\(5\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(2\\)</td><td>\\(6\\)</td><td>\\(12\\)</td><td>\\(16\\)</td></tr></tbody></table>","yti_html":"<p>Determine whether this relationship is linear. Find its slope and starting value.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(-2\\)</td><td>\\(0\\)</td><td>\\(3\\)</td><td>\\(5\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(-4\\)</td><td>\\(2\\)</td><td>\\(11\\)</td><td>\\(17\\)</td></tr></tbody></table>","stages":[{"action":"Find the slope from two table points.","work":"m=\\frac{6-2}{0-(-2)}=\\frac42=2"},{"action":"Check the rate with another interval.","work":"m=\\frac{12-6}{3-0}=2"},{"action":"Find the starting value at x=0.","work":"b=6"},{"action":"State your conclusion.","work":"\\boxed{\\text{Linear; }m=2,\\ b=6}"}]},"LG4A1-P-L1-04":{"example_html":"<p>From the graphed line, determine the slope and the starting value. Explain what happens to y when x increases by 1.</p>","yti_html":"<p>From the graphed line, determine the slope and the starting value. Explain what happens to y when x increases by 1.</p>","stages":[{"action":"Find the horizontal run and vertical rise between the labeled points.","work":"\\text{run}=2,\\quad\\text{rise}=-4"},{"action":"Calculate slope as rise divided by run.","work":"m=\\frac{\\text{rise}}{\\text{run}}=\\frac{-4}{2}=\\boxed{-2}"},{"action":"Read the starting value where the line crosses the y-axis.","work":"b=2"},{"action":"Interpret the slope.","work":"\\boxed{\\text{For every 1 right, y drops 2.}}"}],"slope_graph":true,"yti_answer":"Slope \\(2\\); starting value \\(3\\). For every increase of 1 in \\(x\\), \\(y\\) increases by 2."},"LG4A1-P-L1-05":{"example_html":"<p>Find the slope and starting value of the line <span class=\"bk-math\">\\(y=3\\)</span>. Give the point on the line when <span class=\"bk-math\">\\(x=-6\\)</span>.</p>","yti_html":"<p>Find the slope and starting value of the line <span class=\"bk-math\">\\(y=5\\)</span>. Give the point on the line when <span class=\"bk-math\">\\(x=-2\\)</span>.</p>","stages":[{"action":"Recognize that y is constant for every x.","work":"y=3\\ \\Rightarrow\\ \\text{horizontal line}"},{"action":"Find the slope and starting value.","work":"m=0,\\quad b=3"},{"action":"Give the point at x=-6.","work":"\\boxed{(-6,3)}"}],"yti_answer":"Slope 0; starting value 5; point \\((-2,5)\\).","omit_graph":true},"LG4A1-P-L2-01":{"example_html":"<p>Determine the rate of change shown in the table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(1\\)</td><td>\\(3\\)</td><td>\\(7\\)</td><td>\\(12\\)</td></tr><tr><th>y</th><td>\\(11\\)</td><td>\\(15\\)</td><td>\\(23\\)</td><td>\\(33\\)</td></tr></tbody></table>","yti_html":"<p>Determine the rate of change shown in the table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(1\\)</td><td>\\(3\\)</td><td>\\(7\\)</td><td>\\(12\\)</td></tr><tr><th>y</th><td>\\(8\\)</td><td>\\(18\\)</td><td>\\(38\\)</td><td>\\(63\\)</td></tr></tbody></table>","stages":[{"action":"Find the rate of change from x=1 to x=3.","work":"m_1=\\frac{15-11}{3-1}=\\frac4{2}=2"},{"action":"Find the rate of change from x=3 to x=7.","work":"m_2=\\frac{23-15}{7-3}=\\frac8{4}=2"},{"action":"Check the final interval, from x=7 to x=12.","work":"m_3=\\frac{33-23}{12-7}=\\frac{10}{5}=2"},{"action":"Compare all three rates and state the rate of change.","work":"\\boxed{m_1=m_2=m_3=2\\text{; rate of change }2}"}],"yti_answer":"The three interval rates are \\(\\frac{18-8}{3-1}=5\\), \\(\\frac{38-18}{7-3}=5\\), and \\(\\frac{63-38}{12-7}=5\\). Therefore the rate of change is \\(\\boxed{5}\\) units of \\(y\\) per unit of \\(x\\)."},"LG4A1-P-L3-06":{"example_html":"<p>Determine whether the table represents a linear relationship. Justify using rates of change.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(-2\\)</td><td>\\(1\\)</td><td>\\(4\\)</td><td>\\(8\\)</td></tr><tr><th>y</th><td>\\(0\\)</td><td>\\(-9\\)</td><td>\\(-18\\)</td><td>\\(-30\\)</td></tr></tbody></table>","yti_html":"<p>Determine whether the table represents a linear relationship. Justify using rates of change.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(-2\\)</td><td>\\(1\\)</td><td>\\(4\\)</td><td>\\(8\\)</td></tr><tr><th>y</th><td>\\(-7\\)</td><td>\\(-1\\)</td><td>\\(5\\)</td><td>\\(17\\)</td></tr></tbody></table>","stages":[{"action":"Calculate the rate of change from the first two columns.","work":"m_1=\\frac{-9-0}{1-(-2)}=-3"},{"action":"Calculate the rate of change for the next interval.","work":"m_2=\\frac{-18-(-9)}{4-1}=-3"},{"action":"Calculate the rate of change for the last interval.","work":"m_3=\\frac{-30-(-18)}{8-4}=-3"},{"action":"Compare the rates and decide whether the relationship is linear.","work":"\\boxed{m_1=m_2=m_3=-3\\text{; linear}}"}]},"LG4A1-P-L2-02":{"example_html":"<p>Find the slope of the line through \\(A(-2,-4)\\) and \\(B(2,8)\\). State whether the line rises or falls.</p>","yti_html":"<p>Find the slope of the line through \\(A(-4,-4)\\) and \\(B(-1,-1)\\). State whether the line rises or falls.</p>","stages":[{"action":"Substitute the coordinates into the slope formula.","work":"m=\\frac{8-(-4)}{2-(-2)}"},{"action":"Find the vertical change and horizontal change.","work":"m=\\frac{12}{4}"},{"action":"Divide to find the slope.","work":"m=3"},{"action":"State whether the line rises or falls as x increases.","work":"\\boxed{m=3>0\\text{; the line rises from left to right}}"}],"yti_answer":"Slope \\(m=\\frac{-1-(-4)}{-1-(-4)}=\\boxed{1}\\). Because the slope is positive, the line \\(\\boxed{\\text{rises from left to right}}\\)."},"LG4A1-P-L2-04":{"example_html":"<p>Which relationship has the greater slope? Which has the greater starting value?</p><p><strong>Relationship A</strong></p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(0\\)</td><td>\\(2\\)</td><td>\\(4\\)</td><td>\\(6\\)</td></tr><tr><th>y</th><td>\\(1\\)</td><td>\\(-3\\)</td><td>\\(-7\\)</td><td>\\(-11\\)</td></tr></tbody></table><p><strong>Relationship B</strong></p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(0\\)</td><td>\\(2\\)</td><td>\\(4\\)</td><td>\\(6\\)</td></tr><tr><th>y</th><td>\\(4\\)</td><td>\\(14\\)</td><td>\\(24\\)</td><td>\\(34\\)</td></tr></tbody></table>","yti_html":"<p>Which relationship has the greater slope? Which has the greater starting value?</p><p><strong>Relationship A</strong></p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(0\\)</td><td>\\(2\\)</td><td>\\(4\\)</td><td>\\(6\\)</td></tr><tr><th>y</th><td>\\(8\\)</td><td>\\(16\\)</td><td>\\(24\\)</td><td>\\(32\\)</td></tr></tbody></table><p><strong>Relationship B</strong></p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(0\\)</td><td>\\(2\\)</td><td>\\(4\\)</td><td>\\(6\\)</td></tr><tr><th>y</th><td>\\(0\\)</td><td>\\(6\\)</td><td>\\(12\\)</td><td>\\(18\\)</td></tr></tbody></table>","stages":[{"action":"Calculate the slope of relationship A.","work":"m_A=\\frac{-3-1}{2-0}=\\frac{-4}{2}=-2"},{"action":"Calculate the slope of relationship B.","work":"m_B=\\frac{14-4}{2-0}=\\frac{10}{2}=5"},{"action":"Compare the two slopes.","work":"5>-2\\quad\\Longrightarrow\\quad \\text{B has the greater slope}"},{"action":"Read the starting value of each relationship where x=0.","work":"b_A=1,\\quad b_B=4"},{"action":"Compare the starting values and state both conclusions.","work":"\\boxed{\\text{B has the greater slope and starting value}}"}],"yti_answer":"Slopes: \\(m_A=\\frac{16-8}{2-0}=4\\) and \\(m_B=\\frac{6-0}{2-0}=3\\); A has the greater slope. Starting values: \\(b_A=8\\), \\(b_B=0\\); A has the greater starting value."},"LG4A1-P-L3-04":{"example_html":"<p>Write the equation of the line with slope \\(-5\\) through \\((-1,4)\\).</p>","yti_html":"<p>Write the equation of the line with slope \\(2\\) through \\((2,-4)\\).</p>","stages":[{"action":"Identify the slope and a point on the line.","work":"m=-5,\\quad(h,k)=(-1,4)"},{"action":"Write the equation in graphing form y=m(x-h)+k.","work":"y=-5(x-(-1))+4=-5(x+1)+4"},{"action":"Distribute the slope.","work":"y=-5x-5+4"},{"action":"Combine constants to give slope-intercept form.","work":"\\boxed{y=-5x-1}"},{"action":"Check that the given point is on this line.","work":"4=-5(-1)-1=4\\quad\\checkmark"}],"yti_answer":"Graphing form: \\(y=2(x-2)-4\\). Equivalent: \\(y=2x-8\\)."},"LG4A2-P-L1-01":{"example_html":"<p>Write the equation of the line with slope \\(-3\\) and y-intercept \\(-8\\).</p>","yti_html":"<p>Write the equation of the line with slope \\(-2\\) and y-intercept \\(-3\\).</p>","stages":[{"action":"Identify the slope and starting point (0,b).","work":"m=-3,\\quad(h,k)=(0,-8)"},{"action":"Write graphing form with the known slope and point.","work":"y=-3(x-0)-8"},{"action":"Distribute the slope.","work":"y=-3x+0-8"},{"action":"Combine constants to simplify.","work":"\\boxed{y=-3x-8}"}]},"LG4A2-P-L1-03":{"example_html":"<p>Write the equation of the line represented by this table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(0\\)</td><td>\\(2\\)</td><td>\\(5\\)</td><td>\\(9\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(5\\)</td><td>\\(1\\)</td><td>\\(-5\\)</td><td>\\(-13\\)</td></tr></tbody></table>","yti_html":"<p>Write the equation of the line represented by this table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(0\\)</td><td>\\(2\\)</td><td>\\(5\\)</td><td>\\(9\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(7\\)</td><td>\\(13\\)</td><td>\\(22\\)</td><td>\\(34\\)</td></tr></tbody></table>","stages":[{"action":"Find the slope using two columns of the table.","work":"m=\\frac{1-5}{2-0}=\\frac{-4}{2}=-2"},{"action":"Read the starting value from the column where x=0.","work":"(h,k)=(0,5),\\quad b=5"},{"action":"Write the equation in graphing form.","work":"y=-2(x-0)+5"},{"action":"Distribute -2 through the parentheses.","work":"y=-2x+0+5"},{"action":"Combine constants.","work":"\\boxed{y=-2x+5}"},{"action":"Verify the table point (2,1).","work":"-2(2)+5=1\\quad\\checkmark"}]},"LG4A2-P-L1-04":{"example_html":"<p>Write the equation of the line passing through \\((0,-2)\\) and \\((1,0)\\).</p>","yti_html":"<p>Write the equation of the line passing through \\((0,-2)\\) and \\((1,-4)\\).</p>","stages":[{"action":"Calculate the slope using the two given points.","work":"m=\\frac{0-(-2)}{1-0}=2"},{"action":"Identify a known point on the line.","work":"(h,k)=(0,-2)"},{"action":"Write the equation in graphing form.","work":"y=2(x-0)-2"},{"action":"Distribute the slope.","work":"y=2x+0-2"},{"action":"Combine constants to simplify.","work":"\\boxed{y=2x-2}"}]},"LG4A2-P-L2-07":{"example_html":"<p>Rewrite the equation in slope-intercept form. State its slope and one point on the line.</p><p class=\"bk-display-math\">\\[y=-\\frac{3}{2}(x-2)-7\\]</p>","yti_html":"<p>Rewrite the equation in slope-intercept form. State its slope and one point on the line.</p><p class=\"bk-display-math\">\\[y=-\\frac{1}{2}(x-4)+1\\]</p>","stages":[{"action":"Read the slope and known point from graphing form.","work":"m=-\\frac32,\\quad(h,k)=(2,-7)"},{"action":"Distribute the slope.","work":"y=-\\frac32 x+3-7"},{"action":"Combine constants to reach slope-intercept form.","work":"\\boxed{y=-\\frac32x-4}"}],"yti_answer":"Graphing form: \\(y=-\\frac12(x-4)+1\\). Slope-intercept form: \\(\\boxed{y=-\\frac12x+3}\\). Point \\((4,1)\\); slope \\(-\\frac12\\)."},"LG4A2-P-L3-04":{"example_html":"<p>Write the equation of the line passing through the two points.</p><p><span class=\"bk-math\">\\((3,-6)\\)</span> and <span class=\"bk-math\">\\((1,-4)\\)</span></p>","yti_html":"<p>Write the equation of the line passing through the two points.</p><p><span class=\"bk-math\">\\((3,1)\\)</span> and <span class=\"bk-math\">\\((-3,-5)\\)</span></p>","stages":[{"action":"Find the slope of the line through the two points.","work":"m=\\frac{-4-(-6)}{1-3}=\\frac2{-2}=-1"},{"action":"Use the point (3,-6) to write graphing form.","work":"y=-1(x-3)-6"},{"action":"Distribute -1 across the parentheses.","work":"y=-x+3-6"},{"action":"Combine the constant terms.","work":"\\boxed{y=-x-3}"}],"omit_graph":true,"yti_answer":"Graphing form: \\(\\boxed{y=1(x-3)+1}\\). Equivalent: \\(y=x-2\\); y-intercept \\(-2\\)."},"LG4A2-P-L2-01":{"example_html":"<p>Write the equation of the line represented by this table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(1\\)</td><td>\\(5\\)</td><td>\\(9\\)</td><td>\\(13\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(2\\)</td><td>\\(18\\)</td><td>\\(34\\)</td><td>\\(50\\)</td></tr></tbody></table>","yti_html":"<p>Write the equation of the line represented by this table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(-5\\)</td><td>\\(-2\\)</td><td>\\(1\\)</td><td>\\(4\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(-19\\)</td><td>\\(-7\\)</td><td>\\(5\\)</td><td>\\(17\\)</td></tr></tbody></table>","stages":[{"action":"Find the slope from two table entries.","work":"m=\\frac{18-2}{5-1}=4"},{"action":"Use the known point (1,2) to write graphing form.","work":"y=4(x-1)+2"},{"action":"Distribute 4 to both terms inside the parentheses.","work":"y=4x-4+2"},{"action":"Combine the constant terms.","work":"\\boxed{y=4x-2}"},{"action":"Verify the table point (5,18).","work":"4(5)-2=18\\quad\\checkmark"}]},"LG4A2-P-L2-04":{"example_html":"<p>Write the equation of the line passing through the two points.</p><p><span class=\"bk-math\">\\((-10,13)\\)</span> and <span class=\"bk-math\">\\((0,5)\\)</span></p>","yti_html":"<p>Write the equation of the line passing through the two points.</p><p><span class=\"bk-math\">\\((-4,-1)\\)</span> and <span class=\"bk-math\">\\((0,-3)\\)</span></p>","stages":[{"action":"Find the slope using the two points.","work":"m=\\frac{5-13}{0-(-10)}=-\\frac45"},{"action":"Identify the known point where x=0.","work":"(h,k)=(0,5)"},{"action":"Write the equation in graphing form.","work":"y=-\\frac45(x-0)+5"},{"action":"Distribute the slope.","work":"y=-\\frac45x+0+5"},{"action":"Combine constants to simplify.","work":"\\boxed{y=-\\frac45x+5}"}]},"LG4A2-P-L3-01":{"example_html":"<p>Write the equation of the line passing through the two points.</p><p><span class=\"bk-math\">\\((-5,9)\\)</span> and <span class=\"bk-math\">\\((-3,7)\\)</span></p>","yti_html":"<p>Write the equation of the line passing through the two points.</p><p><span class=\"bk-math\">\\((-1,-2)\\)</span> and <span class=\"bk-math\">\\((1,0)\\)</span></p>","stages":[{"action":"Find the slope from the given points.","work":"m=\\frac{7-9}{-3-(-5)}=-1"},{"action":"Use the point (-5,9) to write graphing form.","work":"y=-1(x+5)+9"},{"action":"Distribute -1 across the parentheses.","work":"y=-x-5+9"},{"action":"Combine the constant terms.","work":"\\boxed{y=-x+4}"}],"yti_answer":"Graphing form: \\(y=1(x+1)-2\\). Equivalent: \\(\\boxed{y=x-1}\\)."},"LG4A3-P-L1-01":{"example_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=4x-4\\]</p>","yti_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=2x-5\\]</p>","stages":[{"action":"Plot the y-intercept.","work":"(0,-4)"},{"action":"Use slope 4 to move right 1 and up 4.","work":"(1,0)"},{"action":"Repeat the rise and run for another point.","work":"(2,4)"},{"action":"Draw the straight line through the plotted points.","work":"\\text{Graph complete: draw the straight line through the plotted points.}"}]},"LG4A3-P-L1-03":{"example_html":"<p>Graph the line. Identify its slope and intercepts.</p><p class=\"bk-display-math\">\\[y=-10\\]</p>","yti_html":"<p>Graph the line. Identify its slope and intercepts.</p><p class=\"bk-display-math\">\\[y=-9\\]</p>","stages":[{"action":"Plot a point with y-coordinate -10.","work":"(0,-10)"},{"action":"Plot a second point with the same y-coordinate.","work":"(4,-10)"},{"action":"Draw a horizontal line through both points.","work":"\\text{The graph is the line } y=-10"},{"action":"State the slope and both intercepts.","work":"\\begin{gathered}m=0,\\quad y\\text{-intercept }(0,-10)\\\\\\text{No }x\\text{-intercept}\\end{gathered}"}]},"LG4A3-P-L1-05":{"example_html":"<p>Graph the line with slope \\(-1\\) passing through \\((-2,0)\\).</p>","yti_html":"<p>Graph the line with slope \\(1\\) passing through \\((-2,-9)\\).</p>","stages":[{"action":"Plot the known point (-2,0).","work":"(-2,0)"},{"action":"Use slope -1: go right 1, down 1.","work":"(-1,-1)"},{"action":"Go left 1, up 1 to locate another point.","work":"(-3,1)"},{"action":"Draw the complete line through the three points.","work":"\\text{The line passes through all three plotted points.}"}],"title":"Graph From a Known Point and Slope"},"LG4A3-P-L2-03":{"example_html":"<p>Graph the equation using its intercepts.</p><p class=\"bk-display-math\">\\[-x-y=8\\]</p>","yti_html":"<p>Graph the equation using its intercepts.</p><p class=\"bk-display-math\">\\[-5x-4y=20\\]</p>","stages":[{"action":"Set y=0 to find the x-intercept.","work":"-x=8\\Rightarrow(-8,0)"},{"action":"Set x=0 to find the y-intercept.","work":"-y=8\\Rightarrow(0,-8)"},{"action":"Plot both intercepts and draw the straight line.","work":"\\text{Graph complete: draw the straight line through the plotted points.}"}]},"LG4A3-P-L2-02":{"example_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=\\frac34(x-4)-4\\]</p>","yti_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=\\frac13(x-0)-5\\]</p>","stages":[{"action":"Identify the slope and point from graphing form.","work":"(h,k)=(4,-4),\\quad m=\\frac34"},{"action":"Plot the known point.","work":"(4,-4)"},{"action":"Use the slope: right 4, up 3.","work":"(8,-1)"},{"action":"Use the slope in reverse: left 4, down 3.","work":"(0,-7)"},{"action":"Draw the line through the points.","work":"\\text{Graph complete: draw the straight line through the plotted points.}"}],"title":"Graph an Equation in Graphing Form","yti_answer":"Graphing form \\(y=\\frac13(x-0)-5\\). Point \\((0,-5)\\), slope \\(\\frac13\\). Another point \\((3,-4)\\)."},"LG4A3-P-L2-01":{"example_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=-\\frac{2}{3}x+3\\]</p>","yti_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=-\\frac{1}{4}x+1\\]</p>","stages":[{"action":"Identify the slope and y-intercept.","work":"m=-\\frac23,\\quad b=3"},{"action":"Plot the y-intercept.","work":"(0,3)"},{"action":"Use slope -2/3: move right 3, down 2.","work":"(3,1)"},{"action":"Move left 3 and up 2 for a third point.","work":"(-3,5)"},{"action":"Draw the complete line through the points.","work":"\\text{Graph complete: draw the straight line through the plotted points.}"}]},"LG4A3-P-L2-04":{"example_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[4x+2y=-8\\]</p>","yti_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[-5x+5y=15\\]</p>","stages":[{"action":"Subtract 4x from both sides to isolate 2y.","work":"2y=-4x-8"},{"action":"Divide each term by 2.","work":"y=-2x-4"},{"action":"Plot the y-intercept.","work":"(0,-4)"},{"action":"Use slope -2 to plot another point.","work":"(1,-6)"},{"action":"Draw the line through the two points.","work":"\\text{Graph complete: draw the straight line through the plotted points.}"}]},"LG4A3-P-L3-02":{"example_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=-\\frac12(x-0)-2\\]</p>","yti_html":"<p>Graph the linear equation.</p><p class=\"bk-display-math\">\\[y=-\\frac32(x-2)-2\\]</p>","stages":[{"action":"Identify the slope and known point.","work":"m=-\\frac12,\\quad(h,k)=(0,-2)"},{"action":"Plot the point (0,-2).","work":"(0,-2)"},{"action":"Use the slope: move right 2, down 1.","work":"(2,-3)"},{"action":"Draw the line through the plotted points.","work":"\\text{Graph complete: draw the straight line through the plotted points.}"}],"yti_answer":"\\(y=-\\frac{3}{2}(x-2)-2=-\\frac{3}{2}x+1\\)","title":"Graph a Negative Fractional Slope in Graphing Form"}};

  function renderIndex(){
    for (const key of keys) {
      const lg=CONTENT.goals[key], chapter=key.startsWith('3.')?'ch3-list':'ch4-list';
      const host=document.getElementById(chapter);
      if (!host) continue;
      const completed=lg.exercises.filter(ex=>saved(ex.family_id)).length;
      const a=el('a','goal-link');a.href=slug(key);
      a.innerHTML=`<span class="goal-number">LG ${esc(key)}</span><h3>${esc(lg.title)}</h3><p>${esc(lg.ican)}</p><div class="goal-foot"><span>${lg.exercises.length} EX + ${lg.exercises.length} You Try Its</span><span>${completed}/${lg.exercises.length} reviewed →</span></div>`;
      host.appendChild(a);
    }
  }
  function renderNav(current){
    const nav=document.getElementById('lg-nav');if(!nav)return;
    for(const lg of keys){const a=el('a',lg===current?'active':'');a.href=slug(lg);a.textContent='LG '+lg;if(lg===current)a.setAttribute('aria-current','page');nav.appendChild(a);}
  }
  function rowHTML(step,i,current,workRevealed) {
    const show=(!current || workRevealed);
    return `<div class="step-row ${current?'current-step':''} ${show?'work-visible':'work-hidden'}">
      <div class="step-num">STEP ${i+1}</div>
      <div class="step-action">${esc(step.action)}</div>
      ${show?`<div class="step-equation" aria-label="Worked result for step ${i+1}">${math(step.work)}</div>`:''}
    </div>`;
  }
  function iconComplete(card, yes){const label=card.querySelector('.completion-indicator');if(label)label.textContent=yes?'Reviewed ✓':'Not marked reviewed';}
  function prepareStartingValueTables(body){
    // Capture the original TeX values before MathJax typesets the table cells.
    body.querySelectorAll('.question-block .bank-content table').forEach(table=>{
      const rows=table.rows;
      if(rows.length<2)return;
      const xCells=Array.from(rows[0].cells), yCells=Array.from(rows[1].cells);
      for(let i=1;i<xCells.length;i++){
        const raw=xCells[i].textContent.trim();
        if(!/^\\\(0\\\)$/.test(raw) && raw!=='0')continue;
        const yRaw=yCells[i]?.textContent.trim()||'';
        if(!yRaw)return;
        table.dataset.startColumn=String(i);
        const note=document.createElement('div');note.className='starting-value-note';note.hidden=true;
        const value=yRaw.replace(/^\\\(|\\\)$/g,'');
        note.textContent='Starting value: when x = 0, y = '+value+' (so b = '+value+').';
        table.insertAdjacentElement('afterend',note);
        break;
      }
    });
  }
  function highlightStartingValues(body,stages,stepIndex,workRevealed){
    const action=stages[stepIndex]?.action||'';
    const active=workRevealed && /starting value.*x\s*=\s*0|b at x\s*=\s*0|starting value from.*x\s*=\s*0|starting value.*point with x\s*=\s*0/i.test(action);
    body.querySelectorAll('.question-block table[data-start-column]').forEach(table=>{
      const n=Number(table.dataset.startColumn);
      for(const row of [table.rows[0],table.rows[1]]){
        Array.from(row?.cells||[]).forEach((cell,i)=>cell.classList.toggle('starting-value-cell',active&&i===n));
      }
      const note=table.nextElementSibling;
      if(note?.classList.contains('starting-value-note'))note.hidden=!active;
    });
  }
  function renderCard(ex,i){
    const ov=ASSESSMENT_OVERRIDES[ex.family_id];
    const stages=ov?.stages || ex.steps.map(st=>({action:st.action,work:st.math}));
    const useGraph=!!(ex.graph && !ov?.omit_graph);
    const readGivenGraph=!!(useGraph && ex.graph.mode==='given');
    const d=el('details','review-card');d.id='example-'+(i+1);
    const summary=el('summary');
    summary.innerHTML=`<span class="card-index">${i+1}</span><span class="summary-title"><strong>${esc(ov?.title || ex.title)}</strong><span>${i<3?'Foundation':'Deeper application'} · Question + guided work + independent practice</span></span><span class="chip ${i<3?'':'deep'}">Level ${ex.level}</span><span class="chevron" aria-hidden="true">›</span>`;
    d.appendChild(summary);
    const body=el('div','card-body');
    const areaHTML=ex.area_model ? `<div class="area-section"><div class="area-heading">Generic rectangle <span>Row × column = cell product</span></div><div class="area-model ex-area" aria-label="Worked generic rectangle"></div></div>` : '';
    const stepPanelHTML=`<div class="step-panel"><div class="step-top"><span>Worked steps — choose Show work before continuing</span><span class="step-counter"></span></div><div class="step-list" aria-live="polite"></div></div>`;
    const stepButtonsHTML=`<div class="buttons step-buttons"><button class="btn primary next-step" type="button">Show work ↓</button><button class="btn reset" type="button">↺ Start again</button></div>`;
    const workedHTML=useGraph
      ? `<div class="worked-graph-layout"><div class="worked-graph-steps">${stepPanelHTML}</div><div class="worked-graph-visual">${stepButtonsHTML}<div class="graph-board example-graph" aria-label="${readGivenGraph?'Given coordinate graph':'Progressive coordinate graph'}"></div><p class="graph-stage-hint">${readGivenGraph?'The line is provided. Use the graph to find the requested features.':'The graph updates after each calculation or plotting action is revealed.'}</p></div></div>`
      : ex.area_model
        ? `<div class="worked-graph-layout worked-area-layout"><div class="worked-graph-steps">${stepPanelHTML}</div><div class="worked-graph-visual worked-area-visual">${stepButtonsHTML}<div class="area-reveal" hidden>${areaHTML}</div></div></div>`
        : `${stepPanelHTML}${stepButtonsHTML}`;
    body.innerHTML=`<h3 class="section-label">EX — Try this question, then reveal the work</h3><div class="question-block"><div class="bank-content">${ov?.example_html || ex.example_html}</div></div>${workedHTML}<h3 class="work-title">You Try It — Solve independently</h3><div class="yti-block"><div class="bank-content">${ov?.yti_html || ex.yti_html}</div></div>${ex.area_model?'<div class="area-section"><div class="area-heading">Your generic rectangle <span>Fill the cells before checking</span></div><div class="area-model yti-area" aria-label="Blank generic rectangle for independent practice"></div></div>':''}${useGraph?`<div class="graph-layout"><div class="graph-board yti-graph" aria-label="${readGivenGraph?'Given line for reading':'Blank interactive graph for You Try It'}"></div><div class="graph-note"><strong>Try it first.</strong><p>${readGivenGraph?'Read the line and calculate before checking.':'Sketch the line directly on the grid, then check your answer.'}</p>${readGivenGraph?'':'<div class="graph-actions"><button class="btn clear-ink" type="button">Clear my graph</button></div>'}</div></div>`:''}<p class="yti-hint">Show your work on paper or in your notes before checking. No grade is recorded.</p><div class="buttons"><button type="button" class="btn check-answer">Check answer</button></div><div class="answer-panel" hidden><strong>You Try It answer</strong><div class="answer-text"></div></div><div class="complete-row"><label><input type="checkbox" class="mark-reviewed"/> <span class="completion-indicator">Not marked reviewed</span></label><span class="source-note">Approved Practice family ${esc(ex.family_id)} · EX ${esc(ex.example_id)} · YTI ${esc(ex.yti_id)} · Question wording shortened for review</span></div>`;
    d.appendChild(body);
    prepareStartingValueTables(body);
    let stepIndex=0,workRevealed=false;
    const list=body.querySelector('.step-list'),next=body.querySelector('.next-step'),counter=body.querySelector('.step-counter');
    const renderSteps=(doTypeset=true)=>{
      list.innerHTML=stages.slice(0,stepIndex+1).map((st,j)=>rowHTML(st,j,j===stepIndex,workRevealed)).join('');
      highlightStartingValues(body,stages,stepIndex,workRevealed);
      counter.textContent=`${stepIndex+1} / ${stages.length}`;
      const finished=workRevealed&&stepIndex===stages.length-1;
      next.disabled=finished;
      next.textContent=finished?'All work shown ✓':workRevealed?'Next step →':'Show work ↓';
      if(useGraph){
        const graph=body.querySelector('.example-graph');
        const progress=stepIndex+(workRevealed?1:0);
        graph.innerHTML=makeGraph(ex.graph.ex,progress,stages.length,false,readGivenGraph,ov?.slope_graph,ex.family_id);
      }
      if(ex.area_model){
        const visual=body.querySelector('.area-reveal');
        // Step 1 shows the setup ONLY after Show work. Steps 2 and 3 fill
        // the first and second product rows respectively; no future products leak.
        const completedIndex=stepIndex+(workRevealed?0:-1);
        visual.hidden=completedIndex<0;
        if(!visual.hidden){
          const area=visual.querySelector('.ex-area'),width=ex.area_model.ex.cols.length;
          const shownCells=Math.min(2*width,Math.max(0,completedIndex)*width);
          area.innerHTML=makeArea(ex.area_model.ex,shownCells);
          if(doTypeset)typeset(area);
        }
      }
      if(doTypeset){
        typeset(list).then(()=>{
          const panel=body.querySelector('.worked-graph-steps .step-panel');
          if(panel && (stepIndex>0 || workRevealed)) panel.scrollTop=panel.scrollHeight;
        });
      }
    };
    next.addEventListener('click',()=>{
      if(!workRevealed){workRevealed=true;}
      else if(stepIndex<stages.length-1){stepIndex++;workRevealed=false;}
      renderSteps();
    });
    body.querySelector('.reset').addEventListener('click',()=>{stepIndex=0;workRevealed=false;renderSteps();const panel=body.querySelector('.worked-graph-steps .step-panel');if(panel)panel.scrollTop=0;});
    const ans=body.querySelector('.answer-panel');
    body.querySelector('.check-answer').addEventListener('click',event=>{
      ans.hidden=!ans.hidden;event.currentTarget.textContent=ans.hidden?'Check answer':'Hide answer';
      if(!ans.hidden){ans.querySelector('.answer-text').innerHTML=esc(ov?.yti_answer || ex.yti_answer).replace(/\n/g,'<div class="answer-line"></div>');typeset(ans);}
      if(useGraph&&!readGivenGraph){const overlay=body.querySelector('.yti-graph .graph-answer-overlay');if(overlay)overlay.hidden=ans.hidden;}
      if(ex.area_model){const model=body.querySelector('.yti-area');model.innerHTML=makeArea(ex.area_model.yti,ans.hidden?0:99);typeset(model);}
    });
    const box=body.querySelector('.mark-reviewed');box.checked=saved(ex.family_id);iconComplete(d,box.checked);
    box.addEventListener('change',()=>{save(ex.family_id,box.checked);iconComplete(d,box.checked);});
    renderSteps(false);
    if(ex.area_model)body.querySelector('.yti-area').innerHTML=makeArea(ex.area_model.yti,0);
    if(useGraph){
      const target=body.querySelector('.yti-graph');
      target.innerHTML=makeGraph(ex.graph.yti,0,stages.length,true,readGivenGraph,false,ex.family_id);
      if(!readGivenGraph){attachDrawing(target);body.querySelector('.clear-ink').addEventListener('click',()=>{target.querySelector('.graph-freehand').replaceChildren();});}
    }
    d.addEventListener('toggle',()=>{if(d.open)typeset(d);});
    return d;
  }
  // Generic rectangles use approved Practice-family expressions. Students see a blank
  // rectangle until they independently check the parallel You Try It.
  function makeArea(model, count){
    const ths=model.cols.map(x=>`<th scope="col">${math(x)}</th>`).join('');
    let visible=0;
    const rows=model.rows.map((row,i)=>{
      const cells=model.cells[i].map(term=>{
        const fill=visible++<count;
        return `<td class="area-cell ${fill?'filled':'blank'}">${fill?math(term):'<span aria-hidden="true">&nbsp;</span>'}</td>`;
      }).join('');
      return `<tr><th scope="row">${math(row)}</th>${cells}</tr>`;
    }).join('');
    return `<div class="area-scroll"><table class="area-table"><thead><tr><th class="area-corner" aria-label="multiply"></th>${ths}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  // SVG coordinate plane with range [-12,12] on both axes. Every graph renders from the blank state.
  const SIZE=420, PAD=38, SCALE=(SIZE-2*PAD)/24;
  const sx=x=>PAD+(x+12)*SCALE, sy=y=>PAD+(12-y)*SCALE;
  function pmark(point, index, horizontal=false){
    const [x,y]=point;
    const ax=x>8?-8:8;
    // On a horizontal line, stagger the center label below the line so
    // closely-spaced coordinates stay legible at iPad widths.
    const ay=horizontal&&index===1?18:(y>9?18:-9);
    return `<circle class="graph-point" cx="${sx(x)}" cy="${sy(y)}" r="5.5"/><text class="graph-label" x="${sx(x)+ax}" y="${sy(y)+ay}" text-anchor="${ax<0?'end':'start'}">(${fmt(x)}, ${fmt(y)})</text>`;
  }
  function fmt(n){return Number.isInteger(n)?String(n):String(Number(n.toFixed(2)));}
  function lineEdges(m,b){
    let points=[[-12,m*-12+b],[12,m*12+b]];
    if(m!==0)points.push([(-12-b)/m,-12],[(12-b)/m,12]);
    points=points.filter(([x,y])=>x>=-12-1e-7&&x<=12+1e-7&&y>=-12-1e-7&&y<=12+1e-7);
    const distinct=[];for(const p of points)if(!distinct.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6))distinct.push(p);
    if(distinct.length<2)return null;
    distinct.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return[distinct[0],distinct[distinct.length-1]];
  }
  function fullLine(g){
    const pts=lineEdges(g.m,g.b);if(!pts)return '';
    const [a,b]=pts;const x1=sx(a[0]),y1=sy(a[1]),x2=sx(b[0]),y2=sy(b[1]);
    const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,wx=-uy,wy=ux;
    const tip=(x,y,sgn)=>{const xx=x-ux*sgn*13,yy=y-uy*sgn*13;return `<path class="graph-line" d="M${xx+wx*6},${yy+wy*6} L${x},${y} L${xx-wx*6},${yy-wy*6}"/>`;};
    return `<path class="graph-line" d="M${x1},${y1} L${x2},${y2}"/>${tip(x1,y1,-1)}${tip(x2,y2,1)}`;
  }
  function makeGraph(g,stage,nsteps,isYti,readGivenGraph=false,slopeGraph=false,family=""){
    let grid='';
    for(let v=-12;v<=12;v++){
      grid+=`<line class="${v===0?'graph-axis':'graph-grid-line'}" x1="${sx(v)}" y1="${PAD}" x2="${sx(v)}" y2="${SIZE-PAD}"/>`;
      grid+=`<line class="${v===0?'graph-axis':'graph-grid-line'}" x1="${PAD}" y1="${sy(v)}" x2="${SIZE-PAD}" y2="${sy(v)}"/>`;
      if(v!==0 && v%5===0){grid+=`<text class="graph-tick" x="${sx(v)}" y="${sy(0)+17}" text-anchor="middle">${v}</text>`;grid+=`<text class="graph-tick" x="${sx(0)-7}" y="${sy(v)+4}" text-anchor="end">${v}</text>`;}
    }
    grid+=`<text class="graph-tick" x="${sx(0)-8}" y="${sy(0)+16}" text-anchor="end">0</text><text class="graph-tick" x="${SIZE-PAD+9}" y="${sy(0)-6}">x</text><text class="graph-tick" x="${sx(0)+7}" y="${PAD-9}">y</text>`;
    const pointCounts={
      'LG4A3-P-L1-01':[0,1,2,3,3],
      'LG4A3-P-L1-03':[0,1,2,3],
      'LG4A3-P-L1-05':[0,1,2,3,3],
      'LG4A3-P-L2-03':[0,1,2,3],
      'LG4A3-P-L2-02':[0,0,1,2,3,3],
      'LG4A3-P-L2-01':[0,0,1,2,3,4],
      'LG4A3-P-L2-04':[0,0,0,1,2,3],
      'LG4A3-P-L3-02':[0,0,1,2,3]
    };
    const counts=pointCounts[family];
    const staged=counts?counts[Math.min(stage,counts.length-1)]:(Array.isArray(g.stage_point_counts)?g.stage_point_counts[Math.min(stage,g.stage_point_counts.length-1)]:stage);
    const pcount=readGivenGraph?g.points.length:(isYti?0:Math.min(staged,g.points.length));
    const lineVisible=readGivenGraph||(!isYti&&(stage===nsteps||(family==='LG4A3-P-L1-03'&&stage>=3)));
    let plotted='';
    if(pcount>=2&&!readGivenGraph){const a=g.points[0],b=g.points[1];plotted+=`<path class="graph-run" d="M${sx(a[0])},${sy(a[1])} L${sx(b[0])},${sy(a[1])} L${sx(b[0])},${sy(b[1])}"/>`;}
    const staggerHorizontal=family==='LG4A3-P-L1-03';
    for(let i=0;i<pcount;i++)plotted+=pmark(g.points[i],i,staggerHorizontal);
    const completed=fullLine(g)+g.points.map((p,i)=>pmark(p,i,staggerHorizontal)).join('');
    const slopeTriangle=(readGivenGraph && slopeGraph && stage>=1 && !isYti && g.points.length>=2)?(()=>{
      const a=g.points[0],b=g.points[1],run=b[0]-a[0],rise=b[1]-a[1];
      const halfRun=sx((a[0]+b[0])/2),halfRise=sy((a[1]+b[1])/2);
      const horizontalLabel=(run>=0?'right ':'left ')+Math.abs(run);
      const verticalLabel=(rise>=0?'up ':'down ')+Math.abs(rise);
      return `<path class="graph-run" d="M${sx(a[0])},${sy(a[1])} L${sx(b[0])},${sy(a[1])} L${sx(b[0])},${sy(b[1])}"/>
        <text class="graph-slope-label" x="${halfRun}" y="${sy(a[1])+17}" text-anchor="middle">${horizontalLabel}</text>
        <text class="graph-slope-label" x="${sx(b[0])+12}" y="${halfRise+12}">${verticalLabel}</text>`;
    })():'';
    return `<svg class="${isYti&&!readGivenGraph?'draw-surface':''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="${readGivenGraph?'Given graph with line and labeled points':(isYti?'Blank coordinate grid for independent practice':'Progressively revealed graph with plotted points')}"><title>${readGivenGraph?'Given line to read':'Graph shown step by step'}</title><rect x="0" y="0" width="420" height="420" fill="white"/><g>${grid}</g><g class="graph-worked">${lineVisible?fullLine(g):''}${slopeTriangle}${plotted}</g>${isYti&&!readGivenGraph?`<g class="graph-freehand" pointer-events="none"></g><g class="graph-answer-overlay graph-answer-ink" hidden pointer-events="none">${completed}</g>`:''}</svg>`;
  }
  function attachDrawing(target){
    const svg=target.querySelector('svg');const g=svg.querySelector('.graph-freehand');
    let path=null, active=null;
    const pt=e=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)*SIZE/r.width,(e.clientY-r.top)*SIZE/r.height];};
    svg.addEventListener('pointerdown',e=>{if(active!==null)return;active=e.pointerId;try{svg.setPointerCapture(active);}catch(_e){}const [x,y]=pt(e);path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('class','graph-ink');path.setAttribute('d',`M${x},${y}`);g.appendChild(path);e.preventDefault();});
    svg.addEventListener('pointermove',e=>{if(e.pointerId!==active||!path)return;const[x,y]=pt(e);path.setAttribute('d',path.getAttribute('d')+` L${x},${y}`);e.preventDefault();});
    const end=e=>{if(active===e.pointerId){active=null;path=null;}};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  }

  function installStepReviewStyle(){
    const style=el('style');style.textContent=`
      .step-row .step-action{margin-bottom:5px}
      .step-row.work-hidden{background:#f6fafc;border-left:4px solid #5b92b0;padding-left:14px}
      .step-row.current-step .step-action{font-size:17px;font-weight:800}
      .step-row.work-visible .step-equation{margin:12px 0 2px;border-left:3px solid #4f9b86;padding:8px 12px;background:#f2faf7}
      .worked-graph-steps .step-panel{max-height:min(72vh,630px);overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}
      .worked-graph-visual{position:sticky;top:12px;align-self:start}
      .step-buttons .btn.primary{min-width:154px}
      .graph-slope-label{font-size:12px;fill:#8f5223;font-weight:800;paint-order:stroke;stroke:white;stroke-width:3px;stroke-linejoin:round}
      @media(max-width:820px){.worked-graph-steps .step-panel{max-height:500px}.worked-graph-visual{position:static}}
    `;document.head.appendChild(style);
  }

  function installGenericRectangleStyle(){
    const style=el('style');style.textContent=`
      .worked-area-layout{grid-template-columns:minmax(0,1fr) minmax(345px,490px)}
      .worked-area-layout .worked-graph-steps .step-panel{min-height:230px}
      .worked-area-visual .step-buttons{margin:0 0 12px}
      .worked-area-visual .area-section{margin:0}
      .worked-area-visual .area-table{margin:10px auto}
      .worked-area-visual .area-table th,.worked-area-visual .area-table td{min-width:68px;height:62px;padding:6px 7px}
      .worked-area-visual .area-scroll{overflow-x:auto;max-width:100%}
      .worked-area-visual .area-reveal[hidden]{display:none!important}
      @media(max-width:820px){.worked-area-layout{grid-template-columns:1fr}.worked-area-visual{position:static}}
    `;document.head.appendChild(style);
  }
  function renderGoal(lg){
    const data=CONTENT.goals[lg];if(!data)return;
    const title=document.getElementById('goal-title');title.textContent='LG '+lg+' — '+data.title;
    document.title='LG '+lg+' | Algebra 1 Semester Exam Review';
    const sub=document.getElementById('goal-ican');sub.textContent=data.ican;
    const day=document.getElementById('exam-day');day.textContent=lg.startsWith('3.')?'Thursday • Chapter 3 Exam':'Friday • Chapter 4a Exam';
    renderNav(lg);
    const host=document.getElementById('exercises');data.exercises.forEach((ex,i)=>host.appendChild(renderCard(ex,i)));
    const n=keys.indexOf(lg),next=document.getElementById('next-lg');
    if(n<keys.length-1){next.href=slug(keys[n+1]);next.textContent='Next: LG '+keys[n+1]+' →';}else{next.href='index.html';next.textContent='Return to review index →';}
    // Closed examples are typeset only when opened for faster iPad loading.
  }
  document.addEventListener('DOMContentLoaded',()=>{
    installStepReviewStyle();
    installGenericRectangleStyle();
    if(document.body.dataset.goal)renderGoal(document.body.dataset.goal);else renderIndex();
  });
})();
