window.Alg1SemesterReviewData = {
  "schema": "algebra1-semester-review/1",
  "label": "January 13 Exam Review | Available January 8",
  "goals": {
    "3.1": {
      "title": "Exponent Properties",
      "chapter": "Chapter 3",
      "ican": "I can rewrite and simplify exponential expressions using exponent properties.",
      "exercises": [
        {
          "family_id": "LG31-P-L1-01",
          "title": "From Repeated Factors to the Product Rule",
          "level": 1,
          "example_id": "LG31-P-L1-01-V01",
          "example_html": "<p>Consider the expression \\(s^{3}\\cdot s^{3}\\).</p><ol class=\"bk-parts\" type=\"a\"><li>Rewrite both powers as repeated multiplication.</li><li>Count the total number of factors of \\(s\\).</li><li>Rewrite the expression as one power of \\(s\\).</li><li>Complete the rule: \\(a^m\\cdot a^n=a^{\\square}\\).</li></ol>",
          "yti_id": "LG31-P-L1-01-V02",
          "yti_html": "<p>Consider the expression \\(y^{4}\\cdot y^{4}\\).</p><ol class=\"bk-parts\" type=\"a\"><li>Rewrite both powers as repeated multiplication.</li><li>Count the total number of factors of \\(y\\).</li><li>Rewrite the expression as one power of \\(y\\).</li><li>Complete the rule: \\(a^m\\cdot a^n=a^{\\square}\\).</li></ol>",
          "yti_answer": "a. \\(\\underbrace{y\\cdot y\\cdot y\\cdot y}_{4}\\cdot\\underbrace{y\\cdot y\\cdot y\\cdot y}_{4}\\)\nb. 8 factors\nc. \\(y^{8}\\)\nd. \\(m+n\\)",
          "yti_solution": "a. There are 4 and 4 repeated factors.\nb. Counting gives \\(4+4=8\\).\nc. Product rule: \\(y^{4}\\cdot y^{4}=y^{8}\\).\nd. The product rule adds exponents when the bases match.",
          "steps": [
            {
              "math": "s^3\\cdot s^3",
              "action": "Expand each power as repeated multiplication."
            },
            {
              "math": "(s\\cdot s\\cdot s)(s\\cdot s\\cdot s)",
              "action": "Count the factors of the common base."
            },
            {
              "math": "s^{3+3}",
              "action": "Add the exponents; do not multiply them."
            },
            {
              "math": "\\boxed{s^6}\\qquad a^m a^n=a^{m+n}",
              "action": "Final result and product-of-powers rule."
            }
          ]
        },
        {
          "family_id": "LG31-P-L1-03",
          "title": "Quotient Rule as Cancellation",
          "level": 1,
          "example_id": "LG31-P-L1-03-V01",
          "example_html": "<p>Consider the quotient \\(\\frac{s^{6}}{s^{4}}\\), where \\(s\\ne0\\).</p><ol class=\"bk-parts\" type=\"a\"><li>Rewrite the numerator and denominator as repeated multiplication.</li><li>Cancel the common factors.</li><li>Write the simplified result as one power of \\(s\\).</li><li>Complete the rule: \\(\\frac{b^m}{b^n}=b^{\\square}\\).</li></ol>",
          "yti_id": "LG31-P-L1-03-V02",
          "yti_html": "<p>Consider the quotient \\(\\frac{w^{9}}{w^{6}}\\), where \\(w\\ne0\\).</p><ol class=\"bk-parts\" type=\"a\"><li>Rewrite the numerator and denominator as repeated multiplication.</li><li>Cancel the common factors.</li><li>Write the simplified result as one power of \\(w\\).</li><li>Complete the rule: \\(\\frac{b^m}{b^n}=b^{\\square}\\).</li></ol>",
          "yti_answer": "a. \\(\\frac{w\\cdot w\\cdot w\\cdot w\\cdot w\\cdot w\\cdot w\\cdot w\\cdot w}{w\\cdot w\\cdot w\\cdot w\\cdot w\\cdot w}\\)\nb. \\(w^{3}\\)\nc. \\(w^{3}\\)\nd. \\(m-n\\)",
          "yti_solution": "a. Expand 9 factors above and 6 below.\nb. Cancel 6 equal nonzero factors; 3 remain.\nc. Use the quotient rule: \\(w^{9}/w^{6}=w^{3}\\).\nd. Subtract exponents for like nonzero bases.",
          "steps": [
            {
              "math": "\\frac{s^6}{s^4}\\quad(s\\ne0)",
              "action": "Expand numerator and denominator and cancel equal nonzero factors."
            },
            {
              "math": "\\frac{s\\,s\\,s\\,s\\,s\\,s}{s\\,s\\,s\\,s}",
              "action": "Cancel four matching factors; two remain."
            },
            {
              "math": "\\frac{s^6}{s^4}=s^{6-4}",
              "action": "Use the quotient-of-powers rule: subtract the exponents."
            },
            {
              "math": "\\boxed{s^2}\\qquad \\frac{b^m}{b^n}=b^{m-n}",
              "action": "Final result; the denominator base must be nonzero."
            }
          ]
        },
        {
          "family_id": "LG31-P-L1-04",
          "title": "Power of a Power: Multiply Exponents",
          "level": 1,
          "example_id": "LG31-P-L1-04-V01",
          "example_html": "<p>Simplify using the power-of-a-power rule.</p><p class=\"bk-display-math\">\\[(p^{3})^{5}\\]</p>",
          "yti_id": "LG31-P-L1-04-V02",
          "yti_html": "<p>Simplify using the power-of-a-power rule.</p><p class=\"bk-display-math\">\\[(z^{4})^{5}\\]</p>",
          "yti_answer": "\\(z^{20}\\)",
          "yti_solution": "Multiply the exponents: \\((z^{4})^{5}=z^{4\\cdot5}=z^{20}\\).",
          "steps": [
            {
              "math": "(p^3)^5",
              "action": "Multiply the inner and outer exponents."
            },
            {
              "math": "p^{3\\cdot5}",
              "action": "Calculate the product."
            },
            {
              "math": "\\boxed{p^{15}}",
              "action": "Final simplified power."
            }
          ],
          "bank_part": "EX part a; YTI part b of approved family variants"
        },
        {
          "family_id": "LG31-P-L2-04",
          "title": "Negative Exponent in a Product",
          "level": 2,
          "example_id": "LG31-P-L2-04-V01",
          "example_html": "<p>Rewrite with positive exponents. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[5m^{-4}s^{4}\\]</p>",
          "yti_id": "LG31-P-L2-04-V02",
          "yti_html": "<p>Rewrite with positive exponents. Assume variables are nonzero.</p><p class=\"bk-display-math\">\\[6t^{-4}p^{3}\\]</p>",
          "yti_answer": "\\(\\frac{6p^{3}}{t^{4}}\\)",
          "yti_solution": "Rewrite \\(t^{-4}\\) as \\(1/t^4\\). Leave \\(6p^3\\) in the numerator.",
          "steps": [
            {
              "math": "5m^{-4}s^4",
              "action": "Rewrite the factor with a negative exponent as a reciprocal."
            },
            {
              "math": "5\\cdot\\frac1{m^4}\\cdot s^4",
              "action": "Write the product as one fraction."
            },
            {
              "math": "\\boxed{\\frac{5s^4}{m^4}}",
              "action": "Final answer; all exponents are positive."
            }
          ],
          "bank_part": "EX part c; YTI part c of approved family variants"
        },
        {
          "family_id": "LG31-P-L3-02",
          "title": "Independent Multistep Simplification",
          "level": 2,
          "example_id": "LG31-P-L3-02-V01",
          "example_html": "<p>Simplify completely. Write the final answer using positive exponents only. Assume all variable bases are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{(2w^{2}m^{-4})^3\\cdot w^{-3}m^{5}}{w^{4}m}\\]</p>",
          "yti_id": "LG31-P-L3-02-V02",
          "yti_html": "<p>Simplify completely. Write the final answer using positive exponents only. Assume all variable bases are nonzero.</p><p class=\"bk-display-math\">\\[\\frac{(4t^{5}w^{-4})^3\\cdot t^{-3}w^{5}}{2t^{4}w^{3}}\\]</p>",
          "yti_answer": "\\(\\frac{32 t^{8}}{w^{10}}\\)",
          "yti_solution": "Apply the outer cube to the coefficient and both variable factors: \\(64t^{15}w^{-12}\\).\nCombine the remaining factors and divide: \\(t^{8}w^{-10}\\).\nRewrite with positive exponents: \\(\\frac{32 t^{8}}{w^{10}}\\).",
          "steps": [
            {
              "math": "\\frac{(2w^2m^{-4})^3\\cdot w^{-3}m^5}{w^4m}",
              "action": "Apply the outer cube to the coefficient and both variables."
            },
            {
              "math": "\\frac{8w^6m^{-12}\\cdot w^{-3}m^5}{w^4m}",
              "action": "Combine powers of w and m in the numerator."
            },
            {
              "math": "\\frac{8w^3m^{-7}}{w^4m}",
              "action": "Subtract exponents when dividing like bases."
            },
            {
              "math": "8w^{-1}m^{-8}",
              "action": "Rewrite negative exponents as positive powers in the denominator."
            },
            {
              "math": "\\boxed{\\frac{8}{wm^8}}",
              "action": "Final answer. w and m are nonzero."
            }
          ]
        }
      ]
    },
    "3.2": {
      "title": "Distributive Property",
      "chapter": "Chapter 3",
      "ican": "I can multiply and simplify algebraic expressions using the distributive property.",
      "exercises": [
        {
          "family_id": "LG32-P-L1-01",
          "title": "Distribute a Monomial Across a Binomial",
          "level": 1,
          "example_id": "LG32-P-L1-01-V01",
          "example_html": "<p>Use the distributive property to expand and simplify.</p><p class=\"bk-display-math\">\\[6w\\left(2 w + 6\\right)\\]</p>",
          "yti_id": "LG32-P-L1-01-V02",
          "yti_html": "<p>Use the distributive property to expand and simplify.</p><p class=\"bk-display-math\">\\[7x\\left(7 x + 4\\right)\\]</p>",
          "yti_answer": "\\(49 x^{2} + 28 x\\)",
          "yti_solution": "Distribute \\(7x\\) to both terms: \\(49 x^{2} + 28 x\\) = \\(49 x^{2} + 28 x\\).",
          "steps": [
            {
              "math": "6w(2w+6)",
              "action": "Distribute 6w to BOTH terms."
            },
            {
              "math": "(6w)(2w)+(6w)(6)",
              "action": "Multiply the coefficients and combine w factors."
            },
            {
              "math": "\\boxed{12w^2+36w}",
              "action": "Final expanded expression; the terms are unlike."
            }
          ]
        },
        {
          "family_id": "LG32-P-L1-02",
          "title": "Distribute With a Negative Monomial",
          "level": 1,
          "example_id": "LG32-P-L1-02-V01",
          "example_html": "<p>Expand and simplify. Pay attention to the sign of <em>each</em> product.</p><p class=\"bk-display-math\">\\[-6c\\left(7 c - 3\\right)\\]</p>",
          "yti_id": "LG32-P-L1-02-V02",
          "yti_html": "<p>Expand and simplify. Pay attention to the sign of <em>each</em> product.</p><p class=\"bk-display-math\">\\[-8m\\left(8 m - 5\\right)\\]</p>",
          "yti_answer": "\\(- 64 m^{2} + 40 m\\)",
          "yti_solution": "Multiply the negative monomial by both terms: \\(- 64 m^{2} + 40 m\\) = \\(- 64 m^{2} + 40 m\\).",
          "steps": [
            {
              "math": "-6c(7c-3)",
              "action": "Distribute the negative monomial to both terms."
            },
            {
              "math": "(-6c)(7c)+(-6c)(-3)",
              "action": "A negative times a negative is positive."
            },
            {
              "math": "\\boxed{-42c^2+18c}",
              "action": "Final expanded expression."
            }
          ]
        },
        {
          "family_id": "LG32-P-L1-05",
          "title": "Combine Like Terms After Distribution",
          "level": 1,
          "example_id": "LG32-P-L1-05-V01",
          "example_html": "<p>Expand and simplify. First distribute, then combine like terms.</p><p class=\"bk-display-math\">\\[3 n\\left(n + 2\\right) - 7 n^{2}\\]</p>",
          "yti_id": "LG32-P-L1-05-V02",
          "yti_html": "<p>Expand and simplify. First distribute, then combine like terms.</p><p class=\"bk-display-math\">\\[2 z\\left(z + 6\\right) - 6 z^{2}\\]</p>",
          "yti_answer": "\\(- 4 z^{2} + 12 z\\)",
          "yti_solution": "First distribute: \\(2 z^{2} + 12 z\\). Then combine the \\(z^2\\) terms to get \\(- 4 z^{2} + 12 z\\).",
          "steps": [
            {
              "math": "3n(n+2)-7n^2",
              "action": "Distribute 3n without dropping the last term."
            },
            {
              "math": "3n^2+6n-7n^2",
              "action": "Group the n-squared terms."
            },
            {
              "math": "(3-7)n^2+6n",
              "action": "Combine the coefficients."
            },
            {
              "math": "\\boxed{-4n^2+6n}",
              "action": "Final simplified expression."
            }
          ]
        },
        {
          "family_id": "LG32-P-L2-01",
          "title": "Multiply Two Binomials",
          "level": 2,
          "example_id": "LG32-P-L2-01-V01",
          "example_html": "<p>Expand and simplify. Use an area model or the distributive property.</p><p class=\"bk-display-math\">\\[\\left(y + 4\\right)\\left(y + 5\\right)\\]</p>",
          "yti_id": "LG32-P-L2-01-V02",
          "yti_html": "<p>Expand and simplify. Use an area model or the distributive property.</p><p class=\"bk-display-math\">\\[\\left(p + 3\\right)\\left(p + 5\\right)\\]</p>",
          "yti_answer": "\\(p^{2} + 8 p + 15\\)",
          "yti_solution": "Four products: \\(p^2 + 3p + 5p + 15\\). Combine the two linear terms: \\(p^{2} + 8 p + 15\\).",
          "area_model": {
            "ex": {
              "rows": [
                "y",
                "4"
              ],
              "cols": [
                "y",
                "5"
              ],
              "cells": [
                [
                  "y^{2}",
                  "5y"
                ],
                [
                  "4y",
                  "20"
                ]
              ],
              "raw": "y^2+5y+4y+20",
              "answer": "y^2+9y+20",
              "original": "(y+4)(y+5)"
            },
            "yti": {
              "rows": [
                "p",
                "3"
              ],
              "cols": [
                "p",
                "5"
              ],
              "cells": [
                [
                  "p^{2}",
                  "5p"
                ],
                [
                  "3p",
                  "15"
                ]
              ],
              "raw": "p^2+5p+3p+15",
              "answer": "p^2+8p+15"
            }
          },
          "steps": [
            {
              "math": "(y+4)(y+5)",
              "action": "Set up the generic rectangle. Put one factor on the left and the other across the top."
            },
            {
              "math": "y^{2},\\ 5y",
              "action": "Multiply each top term by the first row label. Fill the first row."
            },
            {
              "math": "4y,\\ 20",
              "action": "Multiply each top term by the second row label. Fill the second row."
            },
            {
              "math": "y^2+5y+4y+20",
              "action": "Add all cell products. Combine terms with the same variable power."
            },
            {
              "math": "\\boxed{y^2+9y+20}",
              "action": "Final simplified expression."
            }
          ]
        },
        {
          "family_id": "LG32-P-L2-02",
          "title": "Binomials With Opposite Signs",
          "level": 2,
          "example_id": "LG32-P-L2-02-V01",
          "example_html": "<p>Expand and simplify. Show all four partial products before combining like terms.</p><p class=\"bk-display-math\">\\[\\left(s - 4\\right)\\left(s + 3\\right)\\]</p>",
          "yti_id": "LG32-P-L2-02-V02",
          "yti_html": "<p>Expand and simplify. Show all four partial products before combining like terms.</p><p class=\"bk-display-math\">\\[\\left(a - 7\\right)\\left(a + 6\\right)\\]</p>",
          "yti_answer": "\\(a^{2} - a - 42\\)",
          "yti_solution": "The four products are \\(a^{2}\\), \\(6 a\\), \\(- 7 a\\), and \\(-42\\). Combine the linear terms to get \\(a^{2} - a - 42\\).",
          "steps": [
            {
              "math": "(s-4)(s+3)",
              "action": "Set up the generic rectangle. Put one factor on the left and the other across the top."
            },
            {
              "math": "s^{2},\\ 3s",
              "action": "Multiply each top term by the first row label. Fill the first row."
            },
            {
              "math": "-4s,\\ -12",
              "action": "Multiply each top term by the second row label. Fill the second row."
            },
            {
              "math": "s^2+3s-4s-12",
              "action": "Add all cell products. Combine terms with the same variable power."
            },
            {
              "math": "\\boxed{s^2-s-12}",
              "action": "Final simplified expression."
            }
          ],
          "area_model": {
            "ex": {
              "rows": [
                "s",
                "-4"
              ],
              "cols": [
                "s",
                "3"
              ],
              "cells": [
                [
                  "s^{2}",
                  "3s"
                ],
                [
                  "-4s",
                  "-12"
                ]
              ],
              "raw": "s^2+3s-4s-12",
              "answer": "s^2-s-12",
              "original": "(s-4)(s+3)"
            },
            "yti": {
              "rows": [
                "a",
                "-7"
              ],
              "cols": [
                "a",
                "6"
              ],
              "cells": [
                [
                  "a^{2}",
                  "6a"
                ],
                [
                  "-7a",
                  "-42"
                ]
              ],
              "raw": "a^2+6a-7a-42",
              "answer": "a^2-a-42"
            }
          }
        },
        {
          "family_id": "LG32-P-L2-03",
          "title": "Coefficients in Both Binomials",
          "level": 2,
          "example_id": "LG32-P-L2-03-V01",
          "example_html": "<p>Expand and simplify. Multiply each term in the first factor by each term in the second factor.</p><p class=\"bk-display-math\">\\[\\left(8 b - 4\\right)\\left(7 b + 5\\right)\\]</p>",
          "yti_id": "LG32-P-L2-03-V02",
          "yti_html": "<p>Expand and simplify. Multiply each term in the first factor by each term in the second factor.</p><p class=\"bk-display-math\">\\[\\left(4 c - 3\\right)\\left(7 c + 7\\right)\\]</p>",
          "yti_answer": "\\(28 c^{2} + 7 c - 21\\)",
          "yti_solution": "Compute four products: \\(28 c^{2}\\), \\(28 c\\), \\(- 21 c\\), \\(-21\\). Combine like terms: \\(28 c^{2} + 7 c - 21\\).",
          "area_model": {
            "ex": {
              "rows": [
                "8b",
                "-4"
              ],
              "cols": [
                "7b",
                "5"
              ],
              "cells": [
                [
                  "56b^{2}",
                  "40b"
                ],
                [
                  "-28b",
                  "-20"
                ]
              ],
              "raw": "56b^2+40b-28b-20",
              "answer": "56b^2+12b-20",
              "original": "(8b-4)(7b+5)"
            },
            "yti": {
              "rows": [
                "4c",
                "-3"
              ],
              "cols": [
                "7c",
                "7"
              ],
              "cells": [
                [
                  "28c^{2}",
                  "28c"
                ],
                [
                  "-21c",
                  "-21"
                ]
              ],
              "raw": "28c^2+28c-21c-21",
              "answer": "28c^2+7c-21"
            }
          },
          "steps": [
            {
              "math": "(8b-4)(7b+5)",
              "action": "Set up the generic rectangle. Put one factor on the left and the other across the top."
            },
            {
              "math": "56b^{2},\\ 40b",
              "action": "Multiply each top term by the first row label. Fill the first row."
            },
            {
              "math": "-28b,\\ -20",
              "action": "Multiply each top term by the second row label. Fill the second row."
            },
            {
              "math": "56b^2+40b-28b-20",
              "action": "Add all cell products. Combine terms with the same variable power."
            },
            {
              "math": "\\boxed{56b^2+12b-20}",
              "action": "Final simplified expression."
            }
          ]
        },
        {
          "family_id": "LG32-P-L2-04",
          "title": "Difference of Squares Structure",
          "level": 2,
          "example_id": "LG32-P-L2-04-V01",
          "example_html": "<p>Expand and simplify. Describe what happens to the two middle terms.</p><p class=\"bk-display-math\">\\[\\left(4 w - 3\\right)\\left(4 w + 3\\right)\\]</p>",
          "yti_id": "LG32-P-L2-04-V02",
          "yti_html": "<p>Expand and simplify. Describe what happens to the two middle terms.</p><p class=\"bk-display-math\">\\[\\left(6 x - 2\\right)\\left(6 x + 2\\right)\\]</p>",
          "yti_answer": "a. \\(36 x^{2} - 4\\)\nb. The middle terms cancel because they are opposites.",
          "yti_solution": "Distributing gives \\(36 x^{2}\\) + \\(12 x\\) + \\(- 12 x\\) + \\(-4\\). The linear terms add to zero, leaving \\(36 x^{2} - 4\\).",
          "area_model": {
            "ex": {
              "rows": [
                "4w",
                "-3"
              ],
              "cols": [
                "4w",
                "3"
              ],
              "cells": [
                [
                  "16w^{2}",
                  "12w"
                ],
                [
                  "-12w",
                  "-9"
                ]
              ],
              "raw": "16w^2+12w-12w-9",
              "answer": "16w^2-9",
              "original": "(4w-3)(4w+3)"
            },
            "yti": {
              "rows": [
                "6x",
                "-2"
              ],
              "cols": [
                "6x",
                "2"
              ],
              "cells": [
                [
                  "36x^{2}",
                  "12x"
                ],
                [
                  "-12x",
                  "-4"
                ]
              ],
              "raw": "36x^2+12x-12x-4",
              "answer": "36x^2-4"
            }
          },
          "steps": [
            {
              "math": "(4w-3)(4w+3)",
              "action": "Set up the generic rectangle. Put one factor on the left and the other across the top."
            },
            {
              "math": "16w^{2},\\ 12w",
              "action": "Multiply each top term by the first row label. Fill the first row."
            },
            {
              "math": "-12w,\\ -9",
              "action": "Multiply each top term by the second row label. Fill the second row."
            },
            {
              "math": "16w^2+12w-12w-9",
              "action": "Add all cell products. Combine terms with the same variable power."
            },
            {
              "math": "\\boxed{16w^2-9}",
              "action": "Final simplified expression."
            }
          ]
        },
        {
          "family_id": "LG32-P-L3-01",
          "title": "Binomial by Trinomial",
          "level": 2,
          "example_id": "LG32-P-L3-01-V01",
          "example_html": "<p>Expand and simplify. Organize the three products from each binomial term before combining like powers.</p><p class=\"bk-display-math\">\\[\\left(6 x - 8\\right)\\left(6 x^{2} + 2 x - 5\\right)\\]</p>",
          "yti_id": "LG32-P-L3-01-V02",
          "yti_html": "<p>Expand and simplify. Organize the three products from each binomial term before combining like powers.</p><p class=\"bk-display-math\">\\[\\left(2 y - 8\\right)\\left(4 y^{2} + 7 y - 4\\right)\\]</p>",
          "yti_answer": "\\(8 y^{3} - 18 y^{2} - 64 y + 32\\)",
          "yti_solution": "Six partial products: \\(8 y^{3}\\), \\(14 y^{2}\\), \\(- 8 y\\), \\(- 32 y^{2}\\), \\(- 56 y\\), \\(32\\). Combine equal powers to get \\(8 y^{3} - 18 y^{2} - 64 y + 32\\).",
          "steps": [
            {
              "math": "(6x-8)(6x^2+2x-5)",
              "action": "Set up the generic rectangle. Put one factor on the left and the other across the top."
            },
            {
              "math": "36x^{3},\\ 12x^{2},\\ -30x",
              "action": "Multiply each top term by the first row label. Fill the first row."
            },
            {
              "math": "-48x^{2},\\ -16x,\\ 40",
              "action": "Multiply each top term by the second row label. Fill the second row."
            },
            {
              "math": "36x^3+12x^2-30x-48x^2-16x+40",
              "action": "Add all cell products. Combine terms with the same variable power."
            },
            {
              "math": "\\boxed{36x^3-36x^2-46x+40}",
              "action": "Final simplified expression."
            }
          ],
          "area_model": {
            "ex": {
              "rows": [
                "6x",
                "-8"
              ],
              "cols": [
                "6x^{2}",
                "2x",
                "-5"
              ],
              "cells": [
                [
                  "36x^{3}",
                  "12x^{2}",
                  "-30x"
                ],
                [
                  "-48x^{2}",
                  "-16x",
                  "40"
                ]
              ],
              "raw": "36x^3+12x^2-30x-48x^2-16x+40",
              "answer": "36x^3-36x^2-46x+40",
              "original": "(6x-8)(6x^2+2x-5)"
            },
            "yti": {
              "rows": [
                "2y",
                "-8"
              ],
              "cols": [
                "4y^{2}",
                "7y",
                "-4"
              ],
              "cells": [
                [
                  "8y^{3}",
                  "14y^{2}",
                  "-8y"
                ],
                [
                  "-32y^{2}",
                  "-56y",
                  "32"
                ]
              ],
              "raw": "8y^3+14y^2-8y-32y^2-56y+32",
              "answer": "8y^3-18y^2-64y+32"
            }
          }
        }
      ]
    },
    "3.3": {
      "title": "Solving & Rearranging Equations",
      "chapter": "Chapter 3",
      "ican": "I can solve and rearrange equations using equivalent steps.",
      "exercises": [
        {
          "family_id": "LG33-P-L1-02",
          "title": "Distribute Before Solving",
          "level": 1,
          "example_id": "LG33-P-L1-02-V01",
          "example_html": "<p>Solve by distributing or simplifying the left side first, then use inverse operations.</p><p class=\"bk-display-math\">\\[4\\left(x+6\\right)=24\\]</p>",
          "yti_id": "LG33-P-L1-02-V02",
          "yti_html": "<p>Solve by distributing or simplifying the left side first, then use inverse operations.</p><p class=\"bk-display-math\">\\[9\\left(x+7\\right)=135\\]</p>",
          "yti_answer": "\\(x=8\\)",
          "yti_solution": "\\(9\\left(x+7\\right)=135\\)\n\\(9x+63=135\\)\n\\(9x=72\\)\n\\(x=8\\)",
          "steps": [
            {
              "math": "4(x+6)=24",
              "action": "Distribute 4 to both terms inside the parentheses."
            },
            {
              "math": "4x+24=24",
              "action": "Subtract 24 from both sides."
            },
            {
              "math": "4x=0",
              "action": "Divide both sides by 4."
            },
            {
              "math": "\\boxed{x=0}",
              "action": "Check: 4(0+6)=24."
            }
          ]
        },
        {
          "family_id": "LG33-P-L1-05",
          "title": "Check by Substitution",
          "level": 1,
          "example_id": "LG33-P-L1-05-V01",
          "example_html": "<p>Solve the equation and check the solution by substituting it into the original equation.</p><p class=\"bk-display-math\">\\[9x-2=7x-8\\]</p>",
          "yti_id": "LG33-P-L1-05-V02",
          "yti_html": "<p>Solve the equation and check the solution by substituting it into the original equation.</p><p class=\"bk-display-math\">\\[7x-4=4x+26\\]</p>",
          "yti_answer": "\\(x=10\\)",
          "yti_solution": "\\(7x-4=4x+26\\)\n\\(3x=30\\)\n\\(x=10\\)\nCheck: left \\(66=66\\), right \\(66=66\\). Both sides equal \\(66\\).",
          "steps": [
            {
              "math": "9x-2=7x-8",
              "action": "Subtract 7x from both sides."
            },
            {
              "math": "2x-2=-8",
              "action": "Add 2 to both sides."
            },
            {
              "math": "2x=-6",
              "action": "Divide both sides by 2."
            },
            {
              "math": "\\boxed{x=-3}",
              "action": "Check the original: both sides equal -29."
            }
          ]
        },
        {
          "family_id": "LG33-P-L1-07",
          "title": "Basic Formula Rearrangement",
          "level": 1,
          "example_id": "LG33-P-L1-07-V01",
          "example_html": "<p>Solve each formula for the indicated variable, stating any nonzero restrictions needed for division. Then evaluate using the supplied values.</p><ol class=\"bk-parts\" type=\"a\"><li>\\(P=2l+2w\\) for \\(w\\); use \\(P=44\\) and \\(l=12\\).</li><li>\\(d=rt\\) for \\(t\\); use \\(d=36\\) and \\(r=9\\).</li><li>\\(A=bh\\) for \\(h\\); use \\(A=70\\) and \\(b=7\\).</li></ol>",
          "yti_id": "LG33-P-L1-07-V02",
          "yti_html": "<p>Solve each formula for the indicated variable, stating any nonzero restrictions needed for division. Then evaluate using the supplied values.</p><ol class=\"bk-parts\" type=\"a\"><li>\\(P=2l+2w\\) for \\(w\\); use \\(P=48\\) and \\(l=16\\).</li><li>\\(d=rt\\) for \\(t\\); use \\(d=96\\) and \\(r=12\\).</li><li>\\(A=bh\\) for \\(h\\); use \\(A=20\\) and \\(b=10\\).</li></ol>",
          "yti_answer": "a. \\(w=\\dfrac{P-2l}{2}=8\\)\nb. \\(t=\\dfrac{d}{r}=8\\; (r\\ne0)\\)\nc. \\(h=\\dfrac{A}{b}=2\\; (b\\ne0)\\)",
          "yti_solution": "a. Subtract \\(2l\\) and divide by 2: \\(w=(P-2l)/2\\); substitution gives \\(w=8\\).\nb. Divide both sides by \\(r\\) (requiring \\(r\\ne0\\)): \\(t=d/r\\); substitution gives \\(t=8\\).\nc. Divide both sides by \\(b\\) (requiring \\(b\\ne0\\)): \\(h=A/b\\); substitution gives \\(h=2\\).",
          "steps": [
            {
              "math": "P=2l+2w",
              "action": "To isolate w, subtract 2l from both sides."
            },
            {
              "math": "P-2l=2w",
              "action": "Divide by 2."
            },
            {
              "math": "w=\\frac{P-2l}{2}",
              "action": "Substitute P=44 and l=12."
            },
            {
              "math": "w=\\frac{44-24}{2}=10",
              "action": "Next solve d=rt for t: divide by r (r nonzero)."
            },
            {
              "math": "t=\\frac dr=\\frac{36}{9}=4",
              "action": "Next solve A=bh for h: divide by b (b nonzero)."
            },
            {
              "math": "\\boxed{h=\\frac Ab=\\frac{70}{7}=10}",
              "action": "All three results: w=10, t=4, h=10."
            }
          ]
        },
        {
          "family_id": "LG33-P-L2-06",
          "title": "Absolute-Value Equation With Two Cases",
          "level": 2,
          "example_id": "LG33-P-L2-06-V01",
          "example_html": "<p>Solve. Write and solve both linear equations represented by the absolute-value equation.</p><p class=\"bk-display-math\">\\[\\left|x-6\\right|=7\\]</p>",
          "yti_id": "LG33-P-L2-06-V02",
          "yti_html": "<p>Solve. Write and solve both linear equations represented by the absolute-value equation.</p><p class=\"bk-display-math\">\\[\\left|x+12\\right|=3\\]</p>",
          "yti_answer": "\\(x=-15\\;\\text{or}\\; x=-9\\)",
          "yti_solution": "Case 1: \\(x+12=3\\) gives \\(x=-9\\).\nCase 2: \\(x+12=-3\\) gives \\(x=-15\\).\nBoth values have distance \\(3\\) from \\(-12\\).",
          "steps": [
            {
              "math": "|x-6|=7",
              "action": "Split absolute value into +7 and -7 cases."
            },
            {
              "math": "\\begin{cases}x-6=7\\\\x-6=-7\\end{cases}",
              "action": "Add 6 to both sides of each equation."
            },
            {
              "math": "\\boxed{x=13\\ \\text{or}\\ x=-1}",
              "action": "Verify both numbers are 7 units from 6."
            }
          ]
        },
        {
          "family_id": "LG33-P-L3-02",
          "title": "Variables on Both Sides With Fractions",
          "level": 2,
          "example_id": "LG33-P-L3-02-V01",
          "example_html": "<p>Solve. You may clear fractions first or collect variable terms. Check your answer.</p><p class=\"bk-display-math\">\\[\\frac{1}{2}x-4=\\frac{5}{4}x-1\\]</p>",
          "yti_id": "LG33-P-L3-02-V02",
          "yti_html": "<p>Solve. You may clear fractions first or collect variable terms. Check your answer.</p><p class=\"bk-display-math\">\\[\\frac{2}{4}x-9=\\frac{2}{6}x-13\\]</p>",
          "yti_answer": "\\(x=-24\\)",
          "yti_solution": "\\(\\frac{2}{4}x-9=\\frac{2}{6}x-13\\)\n\\(\\left(\\frac{1}{6}\\right)x=-4\\)\n\\(x=-24\\)\nCheck: each original side evaluates to \\(-21\\).",
          "steps": [
            {
              "math": "\\frac12x-4=\\frac54x-1",
              "action": "Subtract one-half x from both sides."
            },
            {
              "math": "-4=\\frac34x-1",
              "action": "Add 1 to both sides."
            },
            {
              "math": "-3=\\frac34x",
              "action": "Multiply both sides by 4/3."
            },
            {
              "math": "\\boxed{x=-4}",
              "action": "Check: each original side equals -6."
            }
          ]
        }
      ]
    },
    "4a.1": {
      "title": "Linear Relationships & Slope",
      "chapter": "Chapter 4a",
      "ican": "I can recognize, represent, and explain linear relationships using slope and starting value.",
      "exercises": [
        {
          "family_id": "LG4A1-P-L1-01",
          "title": "Constant Change in a Table",
          "level": 1,
          "example_id": "LG4A1-P-L1-01-V01",
          "example_html": "<p>The table shows a relationship between \\(x\\) and \\(y\\).</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(0\\)</td><td>\\(1\\)</td><td>\\(2\\)</td><td>\\(3\\)</td></tr><tr><th>y</th><td>\\(6\\)</td><td>\\(8\\)</td><td>\\(10\\)</td><td>\\(12\\)</td></tr></tbody></table><ol class=\"bk-parts\"><li>Find the change in \\(y\\) whenever \\(x\\) increases by 1.</li><li>Decide whether the relationship is linear.</li><li>State the slope and starting value.</li></ol>",
          "yti_id": "LG4A1-P-L1-01-V02",
          "yti_html": "<p>The table shows a relationship between \\(x\\) and \\(y\\).</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(0\\)</td><td>\\(1\\)</td><td>\\(2\\)</td><td>\\(3\\)</td></tr><tr><th>y</th><td>\\(2\\)</td><td>\\(5\\)</td><td>\\(8\\)</td><td>\\(11\\)</td></tr></tbody></table><ol class=\"bk-parts\"><li>Find the change in \\(y\\) whenever \\(x\\) increases by 1.</li><li>Decide whether the relationship is linear.</li><li>State the slope and starting value.</li></ol>",
          "yti_answer": "Changes: \\(3\\). Linear: yes. Slope \\(3\\), starting value \\(2\\).",
          "yti_solution": "All consecutive changes in output are \\(3\\), so the rate is constant. At \\(x=0\\), the output is \\(y=2\\).",
          "steps": [
            {
              "math": "(0,6)\\rightarrow(1,8)",
              "action": "Find the change in y and x for the first interval."
            },
            {
              "math": "\\frac{\\Delta y}{\\Delta x}=\\frac{8-6}{1-0}=\\frac21",
              "action": "Compare the output changes in all remaining intervals."
            },
            {
              "math": "\\Delta y=2,\\quad\\Delta x=1",
              "action": "Identify the starting value at x=0."
            },
            {
              "math": "\\boxed{m=2,\\quad b=6}",
              "action": "Equal rates imply a linear relationship."
            }
          ]
        },
        {
          "family_id": "LG4A1-P-L1-04",
          "title": "Read Slope From a Graph",
          "level": 1,
          "example_id": "LG4A1-P-L1-04-V01",
          "example_html": "<p>Use the graph of the line through \\((0,2)\\) and \\((2,-2)\\).</p><ol class=\"bk-parts\"><li>Calculate the slope using rise over run.</li><li>Identify the starting value.</li><li>Describe what happens to y when x increases by 1.</li></ol>",
          "yti_id": "LG4A1-P-L1-04-V02",
          "yti_html": "<p>Use the graph of the line through \\((0,3)\\) and \\((2,7)\\).</p><ol class=\"bk-parts\"><li>Calculate the slope using rise over run.</li><li>Identify the starting value.</li><li>Describe what happens to y when x increases by 1.</li></ol>",
          "yti_answer": "Slope \\(2\\); starting value \\(3\\).",
          "yti_solution": "Rise/run = \\(\\frac{7-(3)}{2-0}=2\\). The line crosses the y-axis at \\((0,3)\\).",
          "steps": [
            {
              "math": "(0,2),\\ (2,-2)",
              "action": "On the blank graph, locate the first given point."
            },
            {
              "math": "(0,2)",
              "action": "Locate the second point and count rise and run."
            },
            {
              "math": "m=\\frac{-2-2}{2-0}=\\frac{-4}{2}",
              "action": "Simplify and read the starting value."
            },
            {
              "math": "\\boxed{m=-2,\\quad b=2}",
              "action": "Line falls 2 units per 1 unit to the right."
            }
          ],
          "graph": {
            "ex": {
              "m": -2,
              "b": 2,
              "points": [
                [
                  0,
                  2
                ],
                [
                  2,
                  -2
                ]
              ]
            },
            "yti": {
              "m": 2,
              "b": 3,
              "points": [
                [
                  0,
                  3
                ],
                [
                  2,
                  7
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A1-P-L1-05",
          "title": "Zero Slope",
          "level": 1,
          "example_id": "LG4A1-P-L1-05-V01",
          "example_html": "<p>Consider the equation \\(y=3\\).</p><ol class=\"bk-parts\"><li>Identify its slope and starting value.</li><li>Describe its graph and give the ordered pair when x=-6.</li><li>Explain why the relationship is linear even though y stays constant.</li></ol>",
          "yti_id": "LG4A1-P-L1-05-V02",
          "yti_html": "<p>Consider the equation \\(y=5\\).</p><ol class=\"bk-parts\"><li>Identify its slope and starting value.</li><li>Describe its graph and give the ordered pair when x=-2.</li><li>Explain why the relationship is linear even though y stays constant.</li></ol>",
          "yti_answer": "Slope \\(0\\), starting value \\(5\\); horizontal line.",
          "yti_solution": "Every increase in x changes y by 0, so the rate is constant. The graph is a horizontal line at \\(y=5\\), including \\((-2,5)\\).",
          "steps": [
            {
              "math": "y=3",
              "action": "Plot a point with y-coordinate 3."
            },
            {
              "math": "(0,3)",
              "action": "Choose another x-value with the same y-coordinate."
            },
            {
              "math": "(2,3)",
              "action": "Draw the horizontal line through both points."
            },
            {
              "math": "\\boxed{m=0,\\quad b=3,\\quad (-6,3)}",
              "action": "Final: zero rise for any nonzero run."
            }
          ],
          "graph": {
            "ex": {
              "m": 0,
              "b": 3,
              "points": [
                [
                  0,
                  3
                ],
                [
                  2,
                  3
                ]
              ]
            },
            "yti": {
              "m": 0,
              "b": 5,
              "points": [
                [
                  0,
                  5
                ],
                [
                  2,
                  5
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A1-P-L2-01",
          "title": "Slope From a Table With Unequal Input Intervals",
          "level": 2,
          "example_id": "LG4A1-P-L2-01-V01",
          "example_html": "<p>Calculate the rate of change between different pairs of rows in this table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(1\\)</td><td>\\(3\\)</td><td>\\(7\\)</td><td>\\(12\\)</td></tr><tr><th>y</th><td>\\(11\\)</td><td>\\(15\\)</td><td>\\(23\\)</td><td>\\(33\\)</td></tr></tbody></table><ol class=\"bk-parts\"><li>Calculate \\(\\frac{\\Delta y}{\\Delta x}\\) from x=1 to x=3.</li><li>Calculate it from x=3 to x=7.</li><li>Explain why output changes alone cannot establish linearity when input intervals differ.</li></ol>",
          "yti_id": "LG4A1-P-L2-01-V02",
          "yti_html": "<p>Calculate the rate of change between different pairs of rows in this table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(1\\)</td><td>\\(3\\)</td><td>\\(7\\)</td><td>\\(12\\)</td></tr><tr><th>y</th><td>\\(8\\)</td><td>\\(18\\)</td><td>\\(38\\)</td><td>\\(63\\)</td></tr></tbody></table><ol class=\"bk-parts\"><li>Calculate \\(\\frac{\\Delta y}{\\Delta x}\\) from x=1 to x=3.</li><li>Calculate it from x=3 to x=7.</li><li>Explain why output changes alone cannot establish linearity when input intervals differ.</li></ol>",
          "yti_answer": "Both slopes \\(5\\).",
          "yti_solution": "The rates are \\(\\frac{10}{2}\\) and \\(\\frac{20}{4}\\), both \\(5\\). Output changes depend on the input interval.",
          "steps": [
            {
              "math": "(1,11),\\ (3,15)",
              "action": "Compute slope over the first interval."
            },
            {
              "math": "m_1=\\frac{15-11}{3-1}=\\frac42=2",
              "action": "Compute slope from x=3 to x=7."
            },
            {
              "math": "m_2=\\frac{23-15}{7-3}=\\frac84=2",
              "action": "Compare the rates, NOT just the raw output changes."
            },
            {
              "math": "\\boxed{m_1=m_2=2}",
              "action": "Input intervals differ, but rates agree."
            }
          ]
        },
        {
          "family_id": "LG4A1-P-L3-06",
          "title": "Test Linearity From Two Rates",
          "level": 2,
          "example_id": "LG4A1-P-L3-06-V01",
          "example_html": "<p>Use the table below. Do not assume it is linear just because its values seem to follow a pattern.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(-2\\)</td><td>\\(1\\)</td><td>\\(4\\)</td><td>\\(8\\)</td></tr><tr><th>y</th><td>\\(0\\)</td><td>\\(-9\\)</td><td>\\(-18\\)</td><td>\\(-30\\)</td></tr></tbody></table><ol class=\"bk-parts\"><li>Find the rate of change over EACH consecutive input interval.</li><li>Decide whether this relationship is linear and justify using all three rates.</li><li>Only if it is linear, find the slope and starting value. If it is not, explain why a single slope and starting value cannot represent the entire table.</li></ol>",
          "yti_id": "LG4A1-P-L3-06-V02",
          "yti_html": "<p>Use the table below. Do not assume it is linear just because its values seem to follow a pattern.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th>x</th><td>\\(-2\\)</td><td>\\(1\\)</td><td>\\(4\\)</td><td>\\(8\\)</td></tr><tr><th>y</th><td>\\(-7\\)</td><td>\\(-1\\)</td><td>\\(5\\)</td><td>\\(17\\)</td></tr></tbody></table><ol class=\"bk-parts\"><li>Find the rate of change over EACH consecutive input interval.</li><li>Decide whether this relationship is linear and justify using all three rates.</li><li>Only if it is linear, find the slope and starting value. If it is not, explain why a single slope and starting value cannot represent the entire table.</li></ol>",
          "yti_answer": "Rates \\(2\\), \\(2\\), \\(3\\); not linear: the rates differ.",
          "yti_solution": "Compute each difference quotient: (-1-(-7))/(1-(-2))=2, (5-(-1))/(4-(1))=2, (17-(5))/(8-(4))=3. The last rate differs from the earlier rates, so no one line fits the entire table.",
          "steps": [
            {
              "math": "(-2,0),(1,-9),(4,-18),(8,-30)",
              "action": "Calculate rate in the first interval."
            },
            {
              "math": "m_1=\\frac{-9-0}{1-(-2)}=-3",
              "action": "Calculate rate in the second interval."
            },
            {
              "math": "m_2=\\frac{-18-(-9)}{4-1}=-3",
              "action": "Calculate rate in the third interval."
            },
            {
              "math": "m_3=\\frac{-30-(-18)}{8-4}=-3",
              "action": "All three rates agree; solve for b using a point."
            },
            {
              "math": "0=-3(-2)+b\\ \\Rightarrow\\ b=-6",
              "action": "Write the relationship."
            },
            {
              "math": "\\boxed{y=-3x-6}",
              "action": "The constant rate proves linearity."
            }
          ]
        }
      ]
    },
    "4a.2": {
      "title": "Writing Linear Equations",
      "chapter": "Chapter 4a",
      "ican": "I can determine and write equations using slope, points, tables, and situations.",
      "exercises": [
        {
          "family_id": "LG4A2-P-L1-01",
          "title": "Equation From Slope and Starting Value",
          "level": 1,
          "example_id": "LG4A2-P-L1-01-V01",
          "example_html": "<p>Write the equation of the line with slope \\(-3\\) and \\(y\\)-intercept \\(-8\\). Write your answer in slope-intercept form.</p>",
          "yti_id": "LG4A2-P-L1-01-V02",
          "yti_html": "<p>Write the equation of the line with slope \\(-2\\) and \\(y\\)-intercept \\(-3\\). Write your answer in slope-intercept form.</p>",
          "yti_answer": "\\(y=-2x-3\\)",
          "yti_solution": "\\(y=mx+b\\) with \\(m=-2\\) and \\(b=-3\\) gives \\(y=-2x-3\\).",
          "steps": [
            {
              "math": "m=-3,\\quad b=-8",
              "action": "Recall slope-intercept form."
            },
            {
              "math": "y=mx+b",
              "action": "Substitute m=-3 and b=-8."
            },
            {
              "math": "y=(-3)x+(-8)",
              "action": "Simplify the signs."
            },
            {
              "math": "\\boxed{y=-3x-8}",
              "action": "Final slope-intercept equation."
            }
          ]
        },
        {
          "family_id": "LG4A2-P-L1-03",
          "title": "Equation From a Table",
          "level": 1,
          "example_id": "LG4A2-P-L1-03-V01",
          "example_html": "<p>Write an equation for the linear relationship in the table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(0\\)</td><td>\\(1\\)</td><td>\\(2\\)</td><td>\\(3\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(5\\)</td><td>\\(3\\)</td><td>\\(1\\)</td><td>\\(-1\\)</td></tr></tbody></table><p>Then verify your equation using the row with \\(x=2\\).</p>",
          "yti_id": "LG4A2-P-L1-03-V02",
          "yti_html": "<p>Write an equation for the linear relationship in the table.</p><table class=\"ch4a-data-table bk-math-table\"><tbody><tr><th scope=\"row\">x</th><td>\\(0\\)</td><td>\\(1\\)</td><td>\\(2\\)</td><td>\\(3\\)</td></tr><tr><th scope=\"row\">y</th><td>\\(7\\)</td><td>\\(10\\)</td><td>\\(13\\)</td><td>\\(16\\)</td></tr></tbody></table><p>Then verify your equation using the row with \\(x=2\\).</p>",
          "yti_answer": "\\(y=3x+7\\); check \\(y(2)=13\\).",
          "yti_solution": "The output changes by \\(3\\) per increase of 1 in the input, and \\(y=7\\) when \\(x=0\\). At \\(x=2\\), \\(y=3\\cdot2+7=13\\).",
          "steps": [
            {
              "math": "(0,5),(1,3),(2,1),(3,-1)",
              "action": "Calculate rise over run using the table."
            },
            {
              "math": "m=\\frac{3-5}{1-0}=-2",
              "action": "Read b at x=0."
            },
            {
              "math": "b=5",
              "action": "Use y=mx+b."
            },
            {
              "math": "y=-2x+5",
              "action": "Verify x=2."
            },
            {
              "math": "\\boxed{y(2)=-4+5=1}",
              "action": "Equation checked against the table."
            }
          ]
        },
        {
          "family_id": "LG4A2-P-L1-04",
          "title": "Equation From Two Easy Points",
          "level": 1,
          "example_id": "LG4A2-P-L1-04-V01",
          "example_html": "<p>A line passes through \\((0,-2)\\) and \\((1,0)\\).</p><ol class=\"bk-parts\"><li>Find the slope.</li><li>Identify the \\(y\\)-intercept.</li><li>Write the equation in slope-intercept form.</li></ol>",
          "yti_id": "LG4A2-P-L1-04-V02",
          "yti_html": "<p>A line passes through \\((0,-2)\\) and \\((1,-4)\\).</p><ol class=\"bk-parts\"><li>Find the slope.</li><li>Identify the \\(y\\)-intercept.</li><li>Write the equation in slope-intercept form.</li></ol>",
          "yti_answer": "Slope \\(-2\\); intercept \\(-2\\); \\(y=-2x-2\\).",
          "yti_solution": "Slope = \\(\\frac{-4-(-2)}{1-0}=-2\\). Since \\((0,-2)\\) is given, \\(b=-2\\). Thus \\(y=-2x-2\\).",
          "steps": [
            {
              "math": "(0,-2),\\ (1,0)",
              "action": "Calculate slope from two points."
            },
            {
              "math": "m=\\frac{0-(-2)}{1-0}=2",
              "action": "Read the y-intercept from (0,-2)."
            },
            {
              "math": "y=2x-2",
              "action": "Verify with (1,0)."
            },
            {
              "math": "\\boxed{0=2(1)-2}",
              "action": "The equation satisfies both points."
            }
          ],
          "graph": {
            "ex": {
              "m": 2,
              "b": -2,
              "points": [
                [
                  0,
                  -2
                ],
                [
                  1,
                  0
                ]
              ]
            },
            "yti": {
              "m": -2,
              "b": -2,
              "points": [
                [
                  0,
                  -2
                ],
                [
                  1,
                  -4
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A2-P-L2-07",
          "title": "Convert Between Forms",
          "level": 2,
          "example_id": "LG4A2-P-L2-07-V01",
          "example_html": "<p>Convert the equation \\(y+7=-\\frac{3}{2}(x-2)\\) from point-slope to slope-intercept form. Then identify its original point and slope.</p>",
          "yti_id": "LG4A2-P-L2-07-V02",
          "yti_html": "<p>Convert the equation \\(y-1=-\\frac{1}{2}(x-4)\\) from point-slope to slope-intercept form. Then identify its original point and slope.</p>",
          "yti_answer": "\\(y=-\\frac{1}{2}x+3\\); point \\((4,1)\\); slope \\(-\\frac{1}{2}\\).",
          "yti_solution": "Distribute \\(-\\frac{1}{2}\\) through \\((x-4)\\), then isolate \\(y\\). It becomes \\(y=-\\frac{1}{2}x+3\\). The original point is \\((4,1)\\).",
          "steps": [
            {
              "math": "y+7=-\\frac32(x-2)",
              "action": "Distribute -3/2 across (x-2)."
            },
            {
              "math": "y+7=-\\frac32x+3",
              "action": "Subtract 7 from both sides."
            },
            {
              "math": "y=-\\frac32x-4",
              "action": "Identify the original point and slope."
            },
            {
              "math": "\\boxed{(h,k)=(2,-7),\\quad m=-\\frac32}",
              "action": "This also describes graphing form y=m(x-h)+k."
            }
          ]
        },
        {
          "family_id": "LG4A2-P-L3-04",
          "title": "Write an Equation When the Intercept Is Not a Given Point",
          "level": 2,
          "example_id": "LG4A2-P-L3-04-V01",
          "example_html": "<p>The coordinate graph shows a line through \\((3,-6)\\) and \\((1,-4)\\); neither given point is the intercept.</p><ol class=\"bk-parts\"><li>Calculate the slope.</li><li>Write a point-slope equation.</li><li>Convert to slope-intercept form.</li><li>State the \\(y\\)-intercept.</li></ol>",
          "yti_id": "LG4A2-P-L3-04-V02",
          "yti_html": "<p>The coordinate graph shows a line through \\((3,1)\\) and \\((-3,-5)\\); neither given point is the intercept.</p><ol class=\"bk-parts\"><li>Calculate the slope.</li><li>Write a point-slope equation.</li><li>Convert to slope-intercept form.</li><li>State the \\(y\\)-intercept.</li></ol>",
          "yti_answer": "\\(y-1=(x-3)\\); \\(y=x-2\\); intercept \\(-2\\).",
          "yti_solution": "Rise over run gives \\(1\\). Using the first point gives \\(y-1=(x-3)\\). Rearranging yields \\(y=x-2\\); the vertical intercept is \\((0,-2)\\).",
          "steps": [
            {
              "math": "(3,-6),\\ (1,-4)",
              "action": "Locate the two given points and calculate the slope."
            },
            {
              "math": "m=\\frac{-4-(-6)}{1-3}=\\frac2{-2}=-1",
              "action": "Write point-slope form using (3,-6)."
            },
            {
              "math": "y+6=-(x-3)",
              "action": "Distribute and isolate y."
            },
            {
              "math": "\\boxed{y=-x-3}",
              "action": "The y-intercept is (0,-3)."
            }
          ],
          "graph": {
            "ex": {
              "m": -1,
              "b": -3,
              "points": [
                [
                  3,
                  -6
                ],
                [
                  1,
                  -4
                ]
              ]
            },
            "yti": {
              "m": 1,
              "b": -2,
              "points": [
                [
                  3,
                  1
                ],
                [
                  -3,
                  -5
                ]
              ]
            }
          }
        }
      ]
    },
    "4a.3": {
      "title": "Graphing Linear Equations",
      "chapter": "Chapter 4a",
      "ican": "I can accurately graph linear equations in multiple forms using slope, intercepts, and points.",
      "exercises": [
        {
          "family_id": "LG4A3-P-L1-01",
          "title": "Graph a Positive-Slope Equation",
          "level": 1,
          "example_id": "LG4A3-P-L1-01-V01",
          "example_html": "<p>Graph \\(y=4x-4\\).</p><ol class=\"bk-parts\"><li>Plot the \\(y\\)-intercept.</li><li>Use rise over run to plot at least two more points.</li><li>Draw the complete line and label the slope and intercept.</li></ol>",
          "yti_id": "LG4A3-P-L1-01-V02",
          "yti_html": "<p>Graph \\(y=2x-5\\).</p><ol class=\"bk-parts\"><li>Plot the \\(y\\)-intercept.</li><li>Use rise over run to plot at least two more points.</li><li>Draw the complete line and label the slope and intercept.</li></ol>",
          "yti_answer": "Slope \\(2\\); \\(y\\)-intercept \\((0,-5)\\); example points \\((0,-5)\\), \\((1,-3)\\), \\((2,-1)\\).",
          "yti_solution": "The slope is \\(m=2\\) and the vertical intercept is \\(b=-5\\). The equation is \\(y=2x-5\\). The point \\((0,-5)\\) satisfies the equation because \\(-5=2(0)-5\\). Plot the points, draw one complete straight line, and extend it through the grid boundaries.",
          "steps": [
            {
              "math": "y=4x-4",
              "action": "Start with a blank grid; plot the y-intercept (0,-4)."
            },
            {
              "math": "(0,-4)",
              "action": "Use m=4/1: move right 1 and up 4."
            },
            {
              "math": "(1,0)",
              "action": "Repeat the same rise/run to find a third point."
            },
            {
              "math": "(2,4)",
              "action": "Draw the complete straight line with arrows."
            },
            {
              "math": "\\boxed{m=4,\\quad b=-4}",
              "action": "Check (1,0): 0=4(1)-4."
            }
          ],
          "graph": {
            "ex": {
              "m": 4,
              "b": -4,
              "points": [
                [
                  0,
                  -4
                ],
                [
                  1,
                  0
                ],
                [
                  2,
                  4
                ]
              ]
            },
            "yti": {
              "m": 2,
              "b": -5,
              "points": [
                [
                  0,
                  -5
                ],
                [
                  1,
                  -3
                ],
                [
                  2,
                  -1
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A3-P-L1-03",
          "title": "Graph a Horizontal Line",
          "level": 1,
          "example_id": "LG4A3-P-L1-03-V01",
          "example_html": "<p>Graph \\(y=-10\\). Identify its slope, \\(y\\)-intercept, and whether it has an \\(x\\)-intercept.</p>",
          "yti_id": "LG4A3-P-L1-03-V02",
          "yti_html": "<p>Graph \\(y=-9\\). Identify its slope, \\(y\\)-intercept, and whether it has an \\(x\\)-intercept.</p>",
          "yti_answer": "\\(y=-9\\); slope \\(0\\); \\(y\\)-intercept \\((0,-9)\\); no \\(x\\)-intercept.",
          "yti_solution": "Every point has output \\(-9\\). Thus the rise is zero, so slope is \\(0\\). The line never reaches \\(y=0\\) because \\(-9\\) is nonzero.",
          "steps": [
            {
              "math": "y=-10",
              "action": "Start with a blank grid; plot (0,-10)."
            },
            {
              "math": "(0,-10)",
              "action": "Choose another point with the same y-coordinate."
            },
            {
              "math": "(4,-10)",
              "action": "Plot a third point and draw the complete horizontal line."
            },
            {
              "math": "\\boxed{m=0,\\quad b=-10}",
              "action": "A nonzero horizontal line has no x-intercept."
            }
          ],
          "graph": {
            "ex": {
              "m": 0,
              "b": -10,
              "points": [
                [
                  0,
                  -10
                ],
                [
                  4,
                  -10
                ],
                [
                  -4,
                  -10
                ]
              ]
            },
            "yti": {
              "m": 0,
              "b": -9,
              "points": [
                [
                  0,
                  -9
                ],
                [
                  4,
                  -9
                ],
                [
                  -4,
                  -9
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A3-P-L1-05",
          "title": "Graph From a Point and Slope",
          "level": 1,
          "example_id": "LG4A3-P-L1-05-V01",
          "example_html": "<p>Graph the line with slope \\(-1\\) through \\((-2,0)\\).</p><ol class=\"bk-parts\"><li>Plot the given point.</li><li>Use rise over run to find two additional points.</li><li>Write the equation after graphing.</li></ol>",
          "yti_id": "LG4A3-P-L1-05-V02",
          "yti_html": "<p>Graph the line with slope \\(1\\) through \\((-2,-9)\\).</p><ol class=\"bk-parts\"><li>Plot the given point.</li><li>Use rise over run to find two additional points.</li><li>Write the equation after graphing.</li></ol>",
          "yti_answer": "\\(y=x-7\\); from \\((-2,-9)\\) use \\((-3,-10)\\) and \\((-1,-8)\\).",
          "yti_solution": "The slope is \\(m=1\\) and the vertical intercept is \\(b=-7\\). The equation is \\(y=x-7\\). The point \\((-2,-9)\\) satisfies the equation because \\(-9=1(-2)-7\\). Plot the points, draw one complete straight line, and extend it through the grid boundaries. For a one-unit move right, the output changes by \\(1\\); move one unit left to subtract the slope.",
          "steps": [
            {
              "math": "m=-1,\\quad (h,k)=(-2,0)",
              "action": "Start with a blank grid; plot the given point (-2,0)."
            },
            {
              "math": "(-2,0)",
              "action": "Use slope -1: move right 1 and down 1."
            },
            {
              "math": "(-1,-1)",
              "action": "Move left 1 and up 1 for another point."
            },
            {
              "math": "(-3,1)",
              "action": "Draw the full line and identify its equation."
            },
            {
              "math": "\\boxed{y=-(x+2)=-x-2}",
              "action": "Graphing form is y=m(x-h)+k."
            }
          ],
          "graph": {
            "ex": {
              "m": -1,
              "b": -2,
              "points": [
                [
                  -2,
                  0
                ],
                [
                  -1,
                  -1
                ],
                [
                  -3,
                  1
                ]
              ]
            },
            "yti": {
              "m": 1,
              "b": -7,
              "points": [
                [
                  -2,
                  -9
                ],
                [
                  -1,
                  -8
                ],
                [
                  -3,
                  -10
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A3-P-L2-03",
          "title": "Graph Standard Form by Intercepts",
          "level": 2,
          "example_id": "LG4A3-P-L2-03-V01",
          "example_html": "<p>Graph \\(-x-y=8\\) using its intercepts.</p><ol class=\"bk-parts\"><li>Find the \\(x\\)-intercept.</li><li>Find the \\(y\\)-intercept.</li><li>Plot both and draw the line.</li><li>Check one additional point in the original equation.</li></ol>",
          "yti_id": "LG4A3-P-L2-03-V02",
          "yti_html": "<p>Graph \\(-5x-4y=20\\) using its intercepts.</p><ol class=\"bk-parts\"><li>Find the \\(x\\)-intercept.</li><li>Find the \\(y\\)-intercept.</li><li>Plot both and draw the line.</li><li>Check one additional point in the original equation.</li></ol>",
          "yti_answer": "Intercepts \\((-4,0)\\) and \\((0,-5)\\); \\(y=-\\frac{5}{4}x-5\\); check \\((-2,-\\frac{5}{2})\\).",
          "yti_solution": "Set \\(y=0\\) to find \\((-4,0)\\); set \\(x=0\\) to get \\((0,-5)\\). Connecting these gives \\(y=-\\frac{5}{4}x-5\\). A third point is their midpoint \\((-2,-\\frac{5}{2})\\). Substitution gives \\(-5(-2)+10=20\\).",
          "steps": [
            {
              "math": "-x-y=8",
              "action": "Start with a blank graph; set y=0 to find the x-intercept."
            },
            {
              "math": "-x=8\\Rightarrow (-8,0)",
              "action": "Set x=0 to find the y-intercept."
            },
            {
              "math": "-y=8\\Rightarrow (0,-8)",
              "action": "Use the midpoint (-4,-4) as a third check point."
            },
            {
              "math": "(-4,-4)",
              "action": "Draw the complete line through both intercepts."
            },
            {
              "math": "\\boxed{y=-x-8}",
              "action": "Check (-4,-4): 4+4=8."
            }
          ],
          "graph": {
            "ex": {
              "m": -1,
              "b": -8,
              "points": [
                [
                  -8,
                  0
                ],
                [
                  0,
                  -8
                ],
                [
                  -4,
                  -4
                ]
              ]
            },
            "yti": {
              "m": -1.25,
              "b": -5,
              "points": [
                [
                  -4,
                  0
                ],
                [
                  0,
                  -5
                ],
                [
                  -2,
                  -2.5
                ]
              ]
            }
          }
        },
        {
          "family_id": "LG4A3-P-L2-02",
          "title": "Graph From Point-Slope Form",
          "level": 2,
          "example_id": "LG4A3-P-L2-02-V01",
          "example_html": "<p>Graph \\(y+4=\\frac{3}{4}(x-4)\\).</p><ol class=\"bk-parts\"><li>Identify the point and slope from the equation.</li><li>Graph using rise over run.</li><li>Convert to slope-intercept form as a check.</li></ol>",
          "yti_id": "LG4A3-P-L2-02-V02",
          "yti_html": "<p>Graph \\(y+5=\\frac{1}{3}(x)\\).</p><ol class=\"bk-parts\"><li>Identify the point and slope from the equation.</li><li>Graph using rise over run.</li><li>Convert to slope-intercept form as a check.</li></ol>",
          "yti_answer": "Given point \\((0,-5)\\); slope \\(\\frac{1}{3}\\); \\(y=\\frac{1}{3}x-5\\).",
          "yti_solution": "The point-slope form uses \\((0,-5)\\) and \\(m=\\frac{1}{3}\\). Distribute and simplify: \\(y=\\frac{1}{3}x-5\\).",
          "steps": [
            {
              "math": "y+4=\\frac34(x-4)",
              "action": "Start with a blank grid; identify point (4,-4) and slope 3/4."
            },
            {
              "math": "(4,-4)",
              "action": "Move right 4 and up 3 to (8,-1)."
            },
            {
              "math": "(8,-1)",
              "action": "Move left 4 and down 3 to (0,-7)."
            },
            {
              "math": "(0,-7)",
              "action": "Draw the line through all three points."
            },
            {
              "math": "\\boxed{y=\\frac34x-7}",
              "action": "Convert as a check: the given point satisfies both forms."
            }
          ],
          "graph": {
            "ex": {
              "m": 0.75,
              "b": -7,
              "points": [
                [
                  4,
                  -4
                ],
                [
                  8,
                  -1
                ],
                [
                  0,
                  -7
                ]
              ]
            },
            "yti": {
              "m": 0.3333333333333333,
              "b": -5,
              "points": [
                [
                  0,
                  -5
                ],
                [
                  3,
                  -4
                ],
                [
                  6,
                  -3
                ]
              ]
            }
          }
        }
      ]
    }
  }
};
