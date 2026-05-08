const co3=[
{q:"Write the syntax of switch-case statement. Write a program using switch case: (i). To find if entered number is even or odd (ii). To find if entered number is positive or negative",
a:`<p><strong>Syntax:</strong></p>
<pre>switch(expression)
{
    case value1: statements; break;
    case value2: statements; break;
    default: statements;
}</pre>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    // Even or Odd
    switch(num % 2)
    {
        case 0: printf("%d is Even\\n", num); break;
        case 1: printf("%d is Odd\\n", num); break;
    }
    // Positive or Negative
    if(num &gt; 0) printf("%d is Positive", num);
    else if(num &lt; 0) printf("%d is Negative", num);
    else printf("Number is Zero");
}</pre>
<div class="out">Enter a number: 7<br>7 is Odd<br>7 is Positive</div>`},

{q:"State advantages of control structure in C",
a:`<ol>
<li><strong>Decision Making:</strong> Allows the program to make decisions and execute different code blocks based on conditions</li>
<li><strong>Code Repetition:</strong> Loops allow executing a block of code multiple times without rewriting</li>
<li><strong>Better Flow Control:</strong> Provides structured way to control program execution flow</li>
<li><strong>Reduced Complexity:</strong> Breaks complex logic into simpler, manageable decision blocks</li>
</ol>`},

{q:"Explain goto statement with example program.",
a:`<div class="def"><strong>goto</strong> is an unconditional jump statement that transfers control to a labeled statement in the same function.</div>
<p><strong>Syntax:</strong> <code>goto label;</code> ... <code>label: statement;</code></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int n = 1;
    print:
        printf("%d ", n);
        n++;
        if(n &lt;= 10)
            goto print;
}</pre>
<div class="out">1 2 3 4 5 6 7 8 9 10</div>
<div class="note">goto is generally avoided as it makes code difficult to read and maintain (spaghetti code).</div>`},

{q:"Print the pattern using nested for loop: 12345 / 1234 / 123 / 12 / 1",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int i, j;
    for(i = 5; i &gt;= 1; i--)
    {
        for(j = 1; j &lt;= i; j++)
        {
            printf("%d", j);
        }
        printf("\\n");
    }
}</pre>
<div class="out">12345<br>1234<br>123<br>12<br>1</div>`,p:true},

{q:"Write 'C' Program to print square root of an entered number",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;
void main()
{
    float num, result;
    printf("Enter a number: ");
    scanf("%f", &amp;num);
    result = sqrt(num);
    printf("Square root of %.2f = %.2f", num, result);
}</pre>
<div class="out">Enter a number: 25<br>Square root of 25.00 = 5.00</div>
<div class="note">Include &lt;math.h&gt; header file to use sqrt() function.</div>`,p:true},

{q:"Write a 'C' program to check if user entered number is prime or not",
a:`<div class="def"><strong>Prime Number:</strong> A number greater than 1 that has no divisors other than 1 and itself.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, i, flag = 0;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    for(i = 2; i &lt;= num/2; i++)
    {
        if(num % i == 0)
        {
            flag = 1;
            break;
        }
    }
    if(flag == 0 &amp;&amp; num &gt; 1)
        printf("%d is a Prime number", num);
    else
        printf("%d is not a Prime number", num);
}</pre>
<div class="out">Enter a number: 7<br>7 is a Prime number</div>`,p:true},

{q:"Write a program to check whether entered number is Armstrong or not",
a:`<div class="def"><strong>Armstrong Number:</strong> A number where sum of cubes of its digits equals the number itself. (e.g., 153 = 1³ + 5³ + 3³)</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, temp, r, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    temp = num;
    while(num != 0)
    {
        r = num % 10;
        sum = sum + (r * r * r);
        num = num / 10;
    }
    if(sum == temp)
        printf("%d is an Armstrong number", temp);
    else
        printf("%d is not an Armstrong number", temp);
}</pre>
<div class="out">Enter a number: 153<br>153 is an Armstrong number</div>`,p:true},

{q:"Write a program to check whether entered number is strong or not",
a:`<div class="def"><strong>Strong Number:</strong> A number where sum of factorials of its digits equals the number. (e.g., 145 = 1! + 4! + 5! = 1+24+120 = 145)</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, temp, r, sum = 0, i;
    long fact;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    temp = num;
    while(num != 0)
    {
        r = num % 10;
        fact = 1;
        for(i = 1; i &lt;= r; i++)
            fact = fact * i;
        sum = sum + fact;
        num = num / 10;
    }
    if(sum == temp)
        printf("%d is a Strong number", temp);
    else
        printf("%d is not a Strong number", temp);
}</pre>
<div class="out">Enter a number: 145<br>145 is a Strong number</div>`,p:true},

{q:"Write syntax and example of do-while loop",
a:`<div class="def"><strong>do-while</strong> is an exit-controlled loop. The body executes at least once before the condition is checked.</div>
<pre>// Syntax
do
{
    // statements
} while(condition);

// Example: Print 1 to 5
#include &lt;stdio.h&gt;
void main()
{
    int i = 1;
    do
    {
        printf("%d ", i);
        i++;
    } while(i &lt;= 5);
}</pre>
<div class="out">1 2 3 4 5</div>`},

{q:"Explain nested loop with example program.",
a:`<div class="def"><strong>Nested loop</strong> is a loop inside another loop. The inner loop completes all iterations for each iteration of the outer loop.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int i, j;
    for(i = 1; i &lt;= 3; i++)
    {
        for(j = 1; j &lt;= 3; j++)
        {
            printf("%d ", j);
        }
        printf("\\n");
    }
}</pre>
<div class="out">1 2 3<br>1 2 3<br>1 2 3</div>`,p:true},

{q:"Write syntax and example of while loop",
a:`<div class="def"><strong>while</strong> is an entry-controlled loop. The condition is checked first, then the body executes.</div>
<pre>// Syntax
while(condition)
{
    // statements
}

// Example: Print 1 to 5
#include &lt;stdio.h&gt;
void main()
{
    int i = 1;
    while(i &lt;= 5)
    {
        printf("%d ", i);
        i++;
    }
}</pre>
<div class="out">1 2 3 4 5</div>`},

{q:"Difference between break and continue",
a:`<table><tr><th>Break</th><th>Continue</th></tr>
<tr><td>Terminates the entire loop</td><td>Skips current iteration only</td></tr>
<tr><td>Control goes to statement after loop</td><td>Control goes to next iteration</td></tr>
<tr><td>Works with loops and switch</td><td>Works with loops only</td></tr>
<tr><td>Syntax: break;</td><td>Syntax: continue;</td></tr></table>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int i;
    // Break example
    for(i=1; i&lt;=10; i++) {
        if(i==5) break;
        printf("%d ", i);
    }
    printf("\\n");
    // Continue example
    for(i=1; i&lt;=10; i++) {
        if(i==5) continue;
        printf("%d ", i);
    }
}</pre>
<div class="out">1 2 3 4<br>1 2 3 4 6 7 8 9 10</div>`},

{q:"Print the pattern using nested for loop: 1 / 22 / 333 / 4444 / 55555",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int i, j;
    for(i = 1; i &lt;= 5; i++)
    {
        for(j = 1; j &lt;= i; j++)
        {
            printf("%d", i);
        }
        printf("\\n");
    }
}</pre>
<div class="out">1<br>22<br>333<br>4444<br>55555</div>`,p:true},

{q:"Write a 'C' program to find greatest of three numbers",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &amp;a, &amp;b, &amp;c);
    if(a &gt; b &amp;&amp; a &gt; c)
        printf("%d is greatest", a);
    else if(b &gt; a &amp;&amp; b &gt; c)
        printf("%d is greatest", b);
    else
        printf("%d is greatest", c);
}</pre>
<div class="out">Enter three numbers: 10 25 15<br>25 is greatest</div>`,p:true},

{q:"Write a program using else if ladder to award grade according to student total marks",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int marks;
    printf("Enter total marks: ");
    scanf("%d", &amp;marks);
    if(marks &gt; 100)
        printf("Invalid input");
    else if(marks &gt;= 70)
        printf("Distinction");
    else if(marks &gt;= 60)
        printf("First Class");
    else if(marks &gt;= 50)
        printf("Second Class");
    else if(marks &gt;= 40)
        printf("Pass Class");
    else
        printf("Fail");
}</pre>
<div class="out">Enter total marks: 75<br>Distinction</div>`,p:true},

{q:"Write a 'C' program to check if the year entered is leap year or not",
a:`<div class="def"><strong>Leap Year:</strong> Divisible by 4, but not by 100 — unless also divisible by 400.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int year;
    printf("Enter a year: ");
    scanf("%d", &amp;year);
    if((year%4==0 &amp;&amp; year%100!=0) || year%400==0)
        printf("%d is a Leap Year", year);
    else
        printf("%d is not a Leap Year", year);
}</pre>
<div class="out">Enter a year: 2024<br>2024 is a Leap Year</div>`,p:true},

{q:"Write a program to check whether entered number is palindrome or not",
a:`<div class="def"><strong>Palindrome:</strong> A number that remains the same when its digits are reversed. (e.g., 121, 1331)</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, temp, r, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    temp = num;
    while(num != 0)
    {
        r = num % 10;
        sum = sum * 10 + r;
        num = num / 10;
    }
    if(sum == temp)
        printf("%d is a Palindrome", temp);
    else
        printf("%d is not a Palindrome", temp);
}</pre>
<div class="out">Enter a number: 121<br>121 is a Palindrome</div>`,p:true},

{q:"Write 'C' Program to count the number of digits in a given number with output.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, count = 0;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    while(num != 0)
    {
        num = num / 10;
        count++;
    }
    printf("Number of digits = %d", count);
}</pre>
<div class="out">Enter a number: 12345<br>Number of digits = 5</div>`,p:true},

{q:"Write syntax and example of for loop",
a:`<pre>// Syntax
for(initialization; condition; updation)
{
    // statements
}

// Example
#include &lt;stdio.h&gt;
void main()
{
    int i;
    for(i = 1; i &lt;= 5; i++)
    {
        printf("%d ", i);
    }
}</pre>
<div class="out">1 2 3 4 5</div>
<p><strong>Working:</strong> 1) Initialize → 2) Check condition → 3) Execute body → 4) Update → Repeat 2-4</p>`},

{q:"Explain if-else with example program",
a:`<pre>// Syntax
if(condition)
{
    // executes when condition is TRUE
}
else
{
    // executes when condition is FALSE
}

// Example
#include &lt;stdio.h&gt;
void main()
{
    int age;
    printf("Enter age: ");
    scanf("%d", &amp;age);
    if(age &gt;= 18)
        printf("Eligible to vote");
    else
        printf("Not eligible to vote");
}</pre>
<div class="out">Enter age: 20<br>Eligible to vote</div>`},

{q:"Write the difference between entry and exit controlled loop",
a:`<table><tr><th>Entry Controlled (for, while)</th><th>Exit Controlled (do-while)</th></tr>
<tr><td>Condition checked BEFORE execution</td><td>Condition checked AFTER execution</td></tr>
<tr><td>Body may not execute at all</td><td>Body executes at least once</td></tr>
<tr><td>Also called pre-tested loop</td><td>Also called post-tested loop</td></tr>
<tr><td>Examples: for, while</td><td>Example: do-while</td></tr></table>`},

{q:"Write a program to check whether entered number is perfect number or not.",
a:`<div class="def"><strong>Perfect Number:</strong> A number equal to the sum of its proper divisors (excluding itself). E.g., 6 = 1+2+3</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, i, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    for(i = 1; i &lt; num; i++)
    {
        if(num % i == 0)
            sum = sum + i;
    }
    if(sum == num)
        printf("%d is a Perfect number", num);
    else
        printf("%d is not a Perfect number", num);
}</pre>
<div class="out">Enter a number: 6<br>6 is a Perfect number</div>`,p:true},

{q:"Write a program to display the sum of digits of a user input number using do-while loop with output.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, sum = 0, r;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    do
    {
        r = num % 10;
        sum = sum + r;
        num = num / 10;
    } while(num != 0);
    printf("Sum of digits = %d", sum);
}</pre>
<div class="out">Enter a number: 1234<br>Sum of digits = 10</div>`,p:true},

{q:"Write the syntax of switch-case statement. Write a program using switch case to calculate area of circle, triangle and rectangle",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int choice;
    float a, b, r, area;
    printf("1. Circle\\n2. Triangle\\n3. Rectangle\\n");
    printf("Enter choice: ");
    scanf("%d", &amp;choice);
    switch(choice)
    {
        case 1:
            printf("Enter radius: ");
            scanf("%f", &amp;r);
            area = 3.14 * r * r;
            printf("Area of Circle = %.2f", area);
            break;
        case 2:
            printf("Enter base and height: ");
            scanf("%f %f", &amp;a, &amp;b);
            area = 0.5 * a * b;
            printf("Area of Triangle = %.2f", area);
            break;
        case 3:
            printf("Enter length and breadth: ");
            scanf("%f %f", &amp;a, &amp;b);
            area = a * b;
            printf("Area of Rectangle = %.2f", area);
            break;
        default:
            printf("Invalid choice");
    }
}</pre>
<div class="out">1. Circle<br>2. Triangle<br>3. Rectangle<br>Enter choice: 1<br>Enter radius: 5<br>Area of Circle = 78.50</div>`,p:true},

{q:"Write a program to find factorial of a number",
a:`<div class="def"><strong>Factorial:</strong> n! = 1 × 2 × 3 × ... × n. E.g., 5! = 120</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int num, i;
    long fact = 1;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    for(i = 1; i &lt;= num; i++)
        fact = fact * i;
    printf("Factorial of %d = %ld", num, fact);
}</pre>
<div class="out">Enter a number: 5<br>Factorial of 5 = 120</div>`,p:true}
];
module.exports=co3;
