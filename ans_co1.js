// CO1: Algorithms & C Fundamentals (14 questions)
const co1 = [
{q:"Define algorithm. Write any two properties of a good algorithm",
a:`<div class="def"><strong>Algorithm</strong> is a step-by-step, finite set of well-defined instructions to solve a specific problem or perform a computation.</div>
<p><strong>Properties of a good algorithm:</strong></p>
<ol>
<li><strong>Finiteness:</strong> An algorithm must terminate after a finite number of steps. It should not run into an infinite loop.</li>
<li><strong>Definiteness:</strong> Each step must be precisely and unambiguously defined. There should be no confusion about what to do at any step.</li>
<li><strong>Input:</strong> An algorithm should have zero or more well-defined inputs.</li>
<li><strong>Output:</strong> It must produce at least one output/result.</li>
<li><strong>Effectiveness:</strong> Every step must be basic enough to be carried out in a finite amount of time.</li>
</ol>`},

{q:"Write an algorithm and draw a flowchart for checking whether the given number is even or odd",
a:`<p><strong>Algorithm:</strong></p>
<ol>
<li>Start</li>
<li>Read the number <strong>num</strong></li>
<li>If num % 2 == 0, then print "Number is Even"</li>
<li>Else print "Number is Odd"</li>
<li>Stop</li>
</ol>
<p><strong>C Program:</strong></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    if(num % 2 == 0)
        printf("%d is Even", num);
    else
        printf("%d is Odd", num);
}</pre>
<div class="out">Enter a number: 7<br>7 is Odd</div>
<div class="note">The modulus operator (%) returns the remainder. If remainder is 0 when divided by 2, the number is even.</div>`},

{q:"Draw and explain Basic structure of C programming",
a:`<p>A C program consists of the following sections:</p>
<ol>
<li><strong>Documentation Section:</strong> Comments describing the program name, author, and purpose. <code>/* ... */</code></li>
<li><strong>Link Section:</strong> Header file inclusions using <code>#include</code> directives (e.g., <code>#include &lt;stdio.h&gt;</code>)</li>
<li><strong>Definition Section:</strong> Symbolic constants using <code>#define</code></li>
<li><strong>Global Declaration Section:</strong> Global variables accessible by all functions</li>
<li><strong>main() Function:</strong> Every C program must have one main() function containing:
  <ul><li><strong>Declaration part:</strong> Variable declarations</li>
  <li><strong>Executable part:</strong> Statements and expressions</li></ul></li>
<li><strong>Sub-program Section:</strong> User-defined functions called from main()</li>
</ol>
<pre>/* Documentation Section */
#include &lt;stdio.h&gt;     // Link Section
#define PI 3.14         // Definition Section
int global_var;         // Global Declaration

int main()              // Main Function
{
    int a;              // Declaration Part
    printf("Hello");    // Executable Part
    return 0;
}</pre>`},

{q:"Define flowchart. Draw any four symbols of flowchart with its meaning",
a:`<div class="def"><strong>Flowchart</strong> is a diagrammatic/graphical representation of an algorithm. It uses standard symbols to show the sequence of steps in a process.</div>
<p><strong>Four symbols of Flowchart:</strong></p>
<table><tr><th>Symbol</th><th>Name</th><th>Meaning</th></tr>
<tr><td>Oval/Ellipse</td><td>Terminal</td><td>Represents Start/Stop of the program</td></tr>
<tr><td>Parallelogram</td><td>Input/Output</td><td>Represents reading input or displaying output</td></tr>
<tr><td>Rectangle</td><td>Process</td><td>Represents computation or processing steps</td></tr>
<tr><td>Diamond</td><td>Decision</td><td>Represents a condition (Yes/No or True/False)</td></tr>
</table>
<p><strong>Advantages of Flowchart:</strong></p>
<ul><li>Easy to understand and communicate</li><li>Helps in debugging and analysis</li></ul>`},

{q:"State any 2 advantages of flowchart",
a:`<p><strong>Advantages of Flowchart:</strong></p>
<ol>
<li><strong>Easy Communication:</strong> Flowcharts are a pictorial representation, making them easier to understand than algorithms written in text. Even non-programmers can understand the logic.</li>
<li><strong>Effective Analysis:</strong> A flowchart helps in analyzing and finding solutions to complex problems by breaking them into simpler steps visually.</li>
<li><strong>Proper Documentation:</strong> Flowcharts serve as good program documentation for future reference and maintenance.</li>
<li><strong>Efficient Coding:</strong> Once a flowchart is drawn, writing the actual program becomes straightforward as the logic is already planned.</li>
</ol>`},

{q:"Define Comments. Explain types of Comments with example program",
a:`<div class="def"><strong>Comments</strong> are non-executable statements in a C program used to provide explanations about the code. They are ignored by the compiler.</div>
<p><strong>Types of Comments:</strong></p>
<p><strong>1. Single-line Comment:</strong> Starts with <code>//</code>. Everything after // on that line is treated as a comment.</p>
<p><strong>2. Multi-line Comment:</strong> Enclosed between <code>/*</code> and <code>*/</code>. Can span multiple lines.</p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    // This is a single-line comment
    printf("Hello World");

    /* This is a
       multi-line comment
       spanning 3 lines */
    printf("Welcome to C");
}</pre>
<div class="out">Hello World<br>Welcome to C</div>`},

{q:"Write use and syntax of printf() and scanf() function",
a:`<p><strong>printf() Function:</strong></p>
<div class="def">printf() is used to display/print output on the screen. It is defined in <code>&lt;stdio.h&gt;</code>.</div>
<p><strong>Syntax:</strong> <code>printf("format string", variable1, variable2, ...);</code></p>
<p><strong>scanf() Function:</strong></p>
<div class="def">scanf() is used to read/accept input from the keyboard. It is defined in <code>&lt;stdio.h&gt;</code>.</div>
<p><strong>Syntax:</strong> <code>scanf("format string", &amp;variable1, &amp;variable2, ...);</code></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int age;
    float salary;
    printf("Enter age and salary: ");  // Output
    scanf("%d %f", &amp;age, &amp;salary);     // Input
    printf("Age = %d, Salary = %.2f", age, salary);
}</pre>
<table><tr><th>Specifier</th><th>Data Type</th></tr>
<tr><td>%d</td><td>int</td></tr>
<tr><td>%f</td><td>float</td></tr>
<tr><td>%c</td><td>char</td></tr>
<tr><td>%s</td><td>string</td></tr></table>`},

{q:"Using a suitable flowchart, Explain process of executing C program",
a:`<p><strong>Steps to execute a C program:</strong></p>
<ol>
<li><strong>Creating/Editing:</strong> Write the source code in a text editor and save with <code>.c</code> extension (e.g., program.c)</li>
<li><strong>Preprocessing:</strong> The preprocessor handles directives like <code>#include</code> and <code>#define</code>, expanding headers and macros</li>
<li><strong>Compiling:</strong> The compiler converts the C source code into object code (machine code). Syntax errors are detected here.</li>
<li><strong>Linking:</strong> The linker combines the object code with library functions (like printf, scanf) to create an executable file (.exe)</li>
<li><strong>Loading:</strong> The loader places the executable program into memory for execution</li>
<li><strong>Executing:</strong> The CPU executes the program and produces the output. Runtime errors are detected here.</li>
</ol>
<div class="note">If errors are found during compilation, we go back to step 1 to fix them. The cycle repeats until the program is error-free.</div>`},

{q:"Define Identifier? Enlist any 3 rules for writing an identifier.",
a:`<div class="def"><strong>Identifier</strong> is a name given to program elements such as variables, functions, arrays, structures, etc. It helps to identify and refer to them in the program.</div>
<p><strong>Rules for writing an Identifier:</strong></p>
<ol>
<li>First character must be an <strong>alphabet (a-z, A-Z) or underscore (_)</strong>. It cannot start with a digit.</li>
<li>Must consist of only <strong>letters, digits, or underscores</strong>. No special characters like @, $, % are allowed.</li>
<li><strong>Cannot be a keyword</strong> (reserved word). e.g., int, float, return cannot be used as identifiers.</li>
<li>C is <strong>case-sensitive</strong>: <code>Total</code>, <code>total</code>, and <code>TOTAL</code> are three different identifiers.</li>
<li>Should <strong>not contain white spaces</strong>.</li>
</ol>
<table><tr><th>Valid</th><th>Invalid</th><th>Reason</th></tr>
<tr><td>age</td><td>2name</td><td>Starts with digit</td></tr>
<tr><td>_temp</td><td>my var</td><td>Contains space</td></tr>
<tr><td>count1</td><td>int</td><td>Keyword</td></tr></table>`},

{q:"Enlist any 4 types of format specifiers in C with example program",
a:`<div class="def"><strong>Format Specifiers</strong> are used in printf() and scanf() to define the type of data to be printed or read.</div>
<table><tr><th>Specifier</th><th>Data Type</th><th>Description</th></tr>
<tr><td>%d</td><td>int</td><td>Signed integer</td></tr>
<tr><td>%f</td><td>float</td><td>Floating point number</td></tr>
<tr><td>%c</td><td>char</td><td>Single character</td></tr>
<tr><td>%s</td><td>char[]</td><td>String (array of characters)</td></tr>
<tr><td>%lf</td><td>double</td><td>Double precision float</td></tr>
<tr><td>%u</td><td>unsigned int</td><td>Unsigned integer</td></tr></table>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10;
    float b = 3.14;
    char c = 'A';
    char name[] = "Daksh";
    printf("Integer: %d\\n", a);
    printf("Float: %f\\n", b);
    printf("Character: %c\\n", c);
    printf("String: %s\\n", name);
}</pre>
<div class="out">Integer: 10<br>Float: 3.140000<br>Character: A<br>String: Daksh</div>`},

{q:"Define Variable. Write any four rules for variable declaration and give any two examples of valid variable declaration",
a:`<div class="def"><strong>Variable</strong> is a named memory location that stores a data value which can change during program execution.</div>
<p><strong>Rules for Variable Declaration:</strong></p>
<ol>
<li>Variable name must <strong>begin with a letter or underscore</strong></li>
<li>It can contain <strong>letters, digits, and underscores</strong> only</li>
<li>Variable name should <strong>not be a keyword</strong></li>
<li><strong>No white spaces</strong> allowed in variable names</li>
<li>C is <strong>case-sensitive</strong>: sum and Sum are different variables</li>
</ol>
<p><strong>Syntax:</strong> <code>datatype variable_name = value;</code></p>
<p><strong>Examples of valid declarations:</strong></p>
<pre>int age = 21;
float salary = 50000.50;
char grade = 'A';
int i, j, k;              // Multiple variables
double pi = 3.14159;</pre>`},

{q:"Write an algorithm and draw a flowchart to find maximum number out of three numbers",
a:`<p><strong>Algorithm:</strong></p>
<ol>
<li>Start</li>
<li>Read three numbers a, b, c</li>
<li>If a &gt; b AND a &gt; c, then print "a is maximum"</li>
<li>Else if b &gt; a AND b &gt; c, then print "b is maximum"</li>
<li>Else print "c is maximum"</li>
<li>Stop</li>
</ol>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &amp;a, &amp;b, &amp;c);
    if(a &gt; b &amp;&amp; a &gt; c)
        printf("%d is the largest", a);
    else if(b &gt; a &amp;&amp; b &gt; c)
        printf("%d is the largest", b);
    else
        printf("%d is the largest", c);
}</pre>
<div class="out">Enter three numbers: 10 25 15<br>25 is the largest</div>`},

{q:"Write an algorithm and draw a flowchart for finding square of number",
a:`<p><strong>Algorithm:</strong></p>
<ol>
<li>Start</li>
<li>Read a number <strong>num</strong></li>
<li>Calculate square = num × num</li>
<li>Print square</li>
<li>Stop</li>
</ol>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, square;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    square = num * num;
    printf("Square of %d = %d", num, square);
}</pre>
<div class="out">Enter a number: 5<br>Square of 5 = 25</div>`},

{q:"Write the use of #include<stdio.h> header file",
a:`<div class="def"><code>#include &lt;stdio.h&gt;</code> is a preprocessor directive that tells the compiler to include the <strong>Standard Input/Output</strong> header file before compilation.</div>
<p><strong>Uses:</strong></p>
<ul>
<li>It provides declarations for <strong>printf()</strong> — to display output on screen</li>
<li>It provides declarations for <strong>scanf()</strong> — to read input from keyboard</li>
<li>Other I/O functions: gets(), puts(), getchar(), putchar(), fopen(), fclose(), etc.</li>
</ul>
<div class="note">Without this header file, the compiler will not recognize printf() and scanf() functions, leading to compilation errors.</div>`},

{q:"Write the use of const keyword",
a:`<div class="def">The <code>const</code> keyword is used to declare a variable whose value <strong>cannot be changed</strong> after initialization. It makes the variable read-only.</div>
<p><strong>Syntax:</strong> <code>const datatype variable_name = value;</code></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    const float PI = 3.14159;
    const int MAX = 100;
    printf("PI = %f\\n", PI);
    printf("MAX = %d\\n", MAX);
    // PI = 3.14;  // ERROR! Cannot modify a const variable
}</pre>
<div class="out">PI = 3.141590<br>MAX = 100</div>
<p><strong>Advantages:</strong></p>
<ul><li>Prevents accidental modification of important values</li>
<li>Improves code readability and maintainability</li>
<li>Compiler can optimize const variables</li></ul>`}
];

module.exports = co1;
