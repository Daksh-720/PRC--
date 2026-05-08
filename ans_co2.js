const co2 = [
{q:"Explain implicit and explicit typecasting with example programs.",
a:`<div class="def"><strong>Typecasting</strong> is the process of converting one data type to another in C.</div>
<p><strong>1. Implicit Typecasting (Automatic):</strong> Done automatically by the compiler when a lower data type is assigned to a higher data type. No data loss occurs.</p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10;
    float b;
    b = a;  // int automatically converted to float
    printf("b = %f", b);  // Output: b = 10.000000
}</pre>
<p><strong>2. Explicit Typecasting (Manual):</strong> Done by the programmer using the cast operator. Used when converting higher to lower data type.</p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 15, b = 2;
    float div;
    div = (float)a / b;  // Explicit cast to float
    printf("Result = %f", div);  // Output: 7.500000
}</pre>
<table><tr><th>Implicit</th><th>Explicit</th></tr>
<tr><td>Done automatically by compiler</td><td>Done manually by programmer</td></tr>
<tr><td>Lower to higher type</td><td>Higher to lower type</td></tr>
<tr><td>No data loss</td><td>Possible data loss</td></tr></table>`},

{q:"Explain logical NOT operator with example program",
a:`<div class="def">The <strong>Logical NOT (!)</strong> operator reverses the truth value of a condition. If the condition is true, it returns false and vice versa.</div>
<p><strong>Syntax:</strong> <code>!(expression)</code></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10;
    printf("a &gt; 5 : %d\\n", (a &gt; 5));     // 1 (true)
    printf("!(a &gt; 5): %d\\n", !(a &gt; 5));   // 0 (false)
    printf("!(a &gt; 15): %d\\n", !(a &gt; 15)); // 1 (true)
}</pre>
<div class="out">a > 5 : 1<br>!(a > 5): 0<br>!(a > 15): 1</div>
<div class="note">In C, 0 = false and any non-zero value = true.</div>`},

{q:"Write an example program for demonstrating bitwise AND operator with explanation",
a:`<div class="def"><strong>Bitwise AND (&amp;)</strong> compares each bit of two numbers. The result bit is 1 only when BOTH corresponding bits are 1.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 12, b = 10;
    printf("a &amp; b = %d", a &amp; b);
}</pre>
<p><strong>Explanation (bit-by-bit):</strong></p>
<pre>  a = 12 →  1100
  b = 10 →  1010
  ─────────────────
  a &amp; b  →  1000 = 8</pre>
<div class="out">a & b = 8</div>`},

{q:"Write an example program for demonstrating bitwise OR Operator with explanation",
a:`<div class="def"><strong>Bitwise OR (|)</strong> compares each bit of two numbers. The result bit is 1 when ANY of the corresponding bits is 1.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 12, b = 10;
    printf("a | b = %d", a | b);
}</pre>
<pre>  a = 12 →  1100
  b = 10 →  1010
  ─────────────────
  a | b  →  1110 = 14</pre>
<div class="out">a | b = 14</div>`},

{q:"Write an example program for demonstrating pre increment operator",
a:`<div class="def"><strong>Pre-increment (++a):</strong> First increments the value by 1, then uses the incremented value in the expression.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 5, b;
    b = ++a;  // a becomes 6 first, then b = 6
    printf("a = %d\\n", a);  // 6
    printf("b = %d\\n", b);  // 6
}</pre>
<div class="out">a = 6<br>b = 6</div>
<div class="note">In pre-increment, the variable is incremented BEFORE it is used in the expression.</div>`},

{q:"Explain logical OR operator with example program",
a:`<div class="def"><strong>Logical OR (||)</strong> returns true (1) if ANY one or both conditions are true. Returns false (0) only when both conditions are false.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10, b = 5;
    printf("%d\\n", (a &gt; 5 || b &gt; 10));  // 1 (first is true)
    printf("%d\\n", (a &gt; 20 || b &gt; 10)); // 0 (both false)
    printf("%d\\n", (a &gt; 5 || b &gt; 2));   // 1 (both true)
}</pre>
<div class="out">1<br>0<br>1</div>
<table><tr><th>A</th><th>B</th><th>A || B</th></tr>
<tr><td>0</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td></tr></table>`},

{q:"Write syntax of conditional operator. Write a Program to print the student failed or passed using conditional operator",
a:`<div class="def"><strong>Conditional (Ternary) Operator (?:)</strong> is the only operator that takes three operands. It is a shorthand for if-else.</div>
<p><strong>Syntax:</strong> <code>condition ? expression1 : expression2;</code></p>
<p>If condition is true, expression1 executes; otherwise expression2 executes.</p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int marks;
    printf("Enter marks: ");
    scanf("%d", &amp;marks);
    (marks &gt;= 40) ? printf("Passed") : printf("Failed");
}</pre>
<div class="out">Enter marks: 55<br>Passed</div>`},

{q:"Write syntax of typecast operator. Write a program to print the ASCII code of a user input character using explicit typecast operator",
a:`<p><strong>Syntax:</strong> <code>(new_type) expression;</code></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    char ch;
    printf("Enter a character: ");
    scanf("%c", &amp;ch);
    printf("ASCII code of '%c' = %d", ch, (int)ch);
}</pre>
<div class="out">Enter a character: A<br>ASCII code of 'A' = 65</div>
<div class="note">The cast (int)ch explicitly converts char to int, displaying its ASCII value.</div>`},

{q:"Write use of following operators: (1) less than equal to (2) greater than",
a:`<p><strong>1. Less than or equal to (&lt;=):</strong> Returns true (1) if left operand is less than or equal to right operand.</p>
<p><strong>2. Greater than (&gt;):</strong> Returns true (1) if left operand is greater than right operand.</p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10, b = 20;
    printf("a &lt;= b : %d\\n", a &lt;= b);  // 1 (true)
    printf("a &gt; b  : %d\\n", a &gt; b);    // 0 (false)
    printf("b &gt; a  : %d\\n", b &gt; a);    // 1 (true)
}</pre>
<div class="out">a &lt;= b : 1<br>a > b  : 0<br>b > a  : 1</div>`},

{q:"Write use of comparison operator with example",
a:`<div class="def"><strong>Comparison (Relational) operators</strong> compare two values and return 1 (true) or 0 (false).</div>
<table><tr><th>Operator</th><th>Meaning</th><th>Example (a=10,b=5)</th><th>Result</th></tr>
<tr><td>&lt;</td><td>Less than</td><td>a &lt; b</td><td>0</td></tr>
<tr><td>&gt;</td><td>Greater than</td><td>a &gt; b</td><td>1</td></tr>
<tr><td>&lt;=</td><td>Less or equal</td><td>a &lt;= b</td><td>0</td></tr>
<tr><td>&gt;=</td><td>Greater or equal</td><td>a &gt;= b</td><td>1</td></tr>
<tr><td>==</td><td>Equal to</td><td>a == b</td><td>0</td></tr>
<tr><td>!=</td><td>Not equal</td><td>a != b</td><td>1</td></tr></table>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10, b = 5;
    if(a &gt; b)
        printf("%d is greater than %d", a, b);
}</pre>
<div class="out">10 is greater than 5</div>`},

{q:"Write an example program for demonstrating post increment operator.",
a:`<div class="def"><strong>Post-increment (a++):</strong> First uses the current value in the expression, then increments the value by 1.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 5, b;
    b = a++;  // b = 5 (current value), then a becomes 6
    printf("a = %d\\n", a);  // 6
    printf("b = %d\\n", b);  // 5
}</pre>
<div class="out">a = 6<br>b = 5</div>
<table><tr><th>Pre-increment (++a)</th><th>Post-increment (a++)</th></tr>
<tr><td>Increment first, then use</td><td>Use first, then increment</td></tr>
<tr><td>b = ++a → a=6, b=6</td><td>b = a++ → a=6, b=5</td></tr></table>`},

{q:"Write an example program for demonstrating sizeof() operator.",
a:`<div class="def"><strong>sizeof()</strong> is a compile-time unary operator that returns the size (in bytes) of a data type or variable.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10;
    float b = 3.14;
    char c = 'A';
    double d = 9.99;
    printf("Size of int    = %lu bytes\\n", sizeof(a));
    printf("Size of float  = %lu bytes\\n", sizeof(b));
    printf("Size of char   = %lu bytes\\n", sizeof(c));
    printf("Size of double = %lu bytes\\n", sizeof(d));
}</pre>
<div class="out">Size of int    = 4 bytes<br>Size of float  = 4 bytes<br>Size of char   = 1 bytes<br>Size of double = 8 bytes</div>`},

{q:"Explain logical AND operator with example program",
a:`<div class="def"><strong>Logical AND (&amp;&amp;)</strong> returns true (1) only when BOTH conditions are true. If any one condition is false, it returns false (0).</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10, b = 20;
    printf("%d\\n", (a &gt; 5 &amp;&amp; b &gt; 15));  // 1 (both true)
    printf("%d\\n", (a &gt; 5 &amp;&amp; b &gt; 25));  // 0 (second false)
    printf("%d\\n", (a &gt; 15 &amp;&amp; b &gt; 15)); // 0 (first false)
}</pre>
<div class="out">1<br>0<br>0</div>
<table><tr><th>A</th><th>B</th><th>A &amp;&amp; B</th></tr>
<tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></table>`},

{q:"Explain Assignment operators with example",
a:`<div class="def"><strong>Assignment operators</strong> are used to assign values to variables. The basic assignment operator is <code>=</code>.</div>
<table><tr><th>Operator</th><th>Example</th><th>Equivalent</th></tr>
<tr><td>=</td><td>a = 10</td><td>a = 10</td></tr>
<tr><td>+=</td><td>a += 5</td><td>a = a + 5</td></tr>
<tr><td>-=</td><td>a -= 3</td><td>a = a - 3</td></tr>
<tr><td>*=</td><td>a *= 2</td><td>a = a * 2</td></tr>
<tr><td>/=</td><td>a /= 4</td><td>a = a / 4</td></tr>
<tr><td>%=</td><td>a %= 3</td><td>a = a % 3</td></tr></table>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 20;
    a += 5;   printf("a += 5  → %d\\n", a);  // 25
    a -= 10;  printf("a -= 10 → %d\\n", a);  // 15
    a *= 2;   printf("a *= 2  → %d\\n", a);  // 30
    a /= 3;   printf("a /= 3  → %d\\n", a);  // 10
    a %= 3;   printf("a %%= 3  → %d\\n", a); // 1
}</pre>`},

{q:"Explain right shift and left shift operator using example programs",
a:`<div class="def"><strong>Left Shift (&lt;&lt;)</strong> shifts bits to the left, filling with 0s. Each shift multiplies by 2.</div>
<div class="def"><strong>Right Shift (&gt;&gt;)</strong> shifts bits to the right. Each shift divides by 2.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 8;  // Binary: 1000
    printf("a &lt;&lt; 1 = %d\\n", a &lt;&lt; 1);  // 16 (10000)
    printf("a &lt;&lt; 2 = %d\\n", a &lt;&lt; 2);  // 32 (100000)
    printf("a &gt;&gt; 1 = %d\\n", a &gt;&gt; 1);  // 4  (100)
    printf("a &gt;&gt; 2 = %d\\n", a &gt;&gt; 2);  // 2  (10)
}</pre>
<div class="out">a &lt;&lt; 1 = 16<br>a &lt;&lt; 2 = 32<br>a >> 1 = 4<br>a >> 2 = 2</div>
<pre>  8 = 1000
  8 &lt;&lt; 1 = 10000 = 16  (8 × 2)
  8 &gt;&gt; 1 = 0100  = 4   (8 / 2)</pre>`},

{q:"Explain types of arithmetic operators using one example program",
a:`<div class="def"><strong>Arithmetic operators</strong> perform mathematical operations on numeric operands.</div>
<table><tr><th>Operator</th><th>Name</th><th>Example</th></tr>
<tr><td>+</td><td>Addition</td><td>a + b</td></tr>
<tr><td>-</td><td>Subtraction</td><td>a - b</td></tr>
<tr><td>*</td><td>Multiplication</td><td>a * b</td></tr>
<tr><td>/</td><td>Division</td><td>a / b</td></tr>
<tr><td>%</td><td>Modulus (Remainder)</td><td>a % b</td></tr></table>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 25, b = 7;
    printf("a + b = %d\\n", a + b);   // 32
    printf("a - b = %d\\n", a - b);   // 18
    printf("a * b = %d\\n", a * b);   // 175
    printf("a / b = %d\\n", a / b);   // 3
    printf("a %% b = %d\\n", a % b);  // 4
}</pre>
<div class="out">a + b = 32<br>a - b = 18<br>a * b = 175<br>a / b = 3<br>a % b = 4</div>
<div class="note">Integer division (/) truncates the decimal part. Modulus (%) gives the remainder.</div>`}
];
module.exports = co2;
