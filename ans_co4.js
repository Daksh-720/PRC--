const co4=[
{q:"Explain user defined function and standard library function with example.",
a:`<div class="def"><strong>Standard Library Functions:</strong> Pre-defined functions provided by C (e.g., printf(), scanf(), sqrt()). They are declared in header files.</div>
<div class="def"><strong>User Defined Functions:</strong> Functions created by the programmer to perform specific tasks.</div>
<pre>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

// User Defined Function
int add(int a, int b)
{
    return a + b;
}

void main()
{
    int result = add(10, 20);          // User defined
    printf("Sum = %d\\n", result);
    printf("Sqrt = %.2f", sqrt(25));   // Library function
}</pre>
<div class="out">Sum = 30<br>Sqrt = 5.00</div>
<table><tr><th>Library Function</th><th>User Defined Function</th></tr>
<tr><td>Pre-defined in C library</td><td>Created by programmer</td></tr>
<tr><td>Declared in header files</td><td>Declared by user</td></tr>
<tr><td>e.g., printf(), strlen()</td><td>e.g., add(), calculate()</td></tr></table>`},

{q:"Explain concept of function types: (i) With return value, With arguments (ii) With arguments, no return value",
a:`<p><strong>(i) With return value, With arguments:</strong></p>
<pre>#include &lt;stdio.h&gt;
int add(int a, int b)  // takes args, returns value
{
    return a + b;
}
void main()
{
    int result = add(10, 20);
    printf("Sum = %d", result);
}</pre>
<p><strong>(ii) With arguments, No return value:</strong></p>
<pre>#include &lt;stdio.h&gt;
void add(int a, int b)  // takes args, no return
{
    printf("Sum = %d", a + b);
}
void main()
{
    add(10, 20);
}</pre>
<div class="out">Sum = 30</div>`,p:true},

{q:"Explain concept of function types: (i) No return value, No arguments (ii) With arguments, no return value",
a:`<p><strong>(i) No return, No arguments:</strong></p>
<pre>#include &lt;stdio.h&gt;
void greet()  // no args, no return
{
    printf("Hello World!\\n");
}
void main()
{
    greet();
}</pre>
<p><strong>(ii) With arguments, No return:</strong></p>
<pre>#include &lt;stdio.h&gt;
void display(int n)  // takes arg, no return
{
    printf("Number = %d", n);
}
void main()
{
    display(25);
}</pre>`,p:true},

{q:"State the Advantages of user defined function (ANY 4 points)",
a:`<ol>
<li><strong>Code Reusability:</strong> Once defined, a function can be called multiple times from anywhere in the program</li>
<li><strong>Modularity:</strong> Large programs can be divided into smaller, manageable modules</li>
<li><strong>Easy Debugging:</strong> Errors can be isolated and fixed within individual functions</li>
<li><strong>Readability:</strong> Functions with meaningful names make code easier to understand</li>
<li><strong>Reduced Code Size:</strong> Avoids repetition of code by calling the same function</li>
</ol>`},

{q:"Explain following terms with example: 1) Formal Parameter 2) Actual parameter",
a:`<div class="def"><strong>Actual Parameters:</strong> Values passed to a function during the function call.</div>
<div class="def"><strong>Formal Parameters:</strong> Variables declared in the function definition that receive the actual values.</div>
<pre>#include &lt;stdio.h&gt;
void add(int x, int y)  // x, y = Formal Parameters
{
    printf("Sum = %d", x + y);
}
void main()
{
    int a = 10, b = 20;
    add(a, b);  // a, b = Actual Parameters
}</pre>
<div class="out">Sum = 30</div>`},

{q:"Write a program to find factorial of a number using recursion",
a:`<div class="def"><strong>Recursion:</strong> A function that calls itself is called a recursive function.</div>
<pre>#include &lt;stdio.h&gt;
int factorial(int n)
{
    if(n == 0 || n == 1)
        return 1;
    else
        return n * factorial(n - 1);
}
void main()
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    printf("Factorial of %d = %d", num, factorial(num));
}</pre>
<div class="out">Enter a number: 5<br>Factorial of 5 = 120</div>
<p><strong>Working:</strong> factorial(5) = 5 × factorial(4) = 5 × 4 × factorial(3) = ... = 5×4×3×2×1 = 120</p>`,p:true},

{q:"Write a program to find cube of a number using function",
a:`<pre>#include &lt;stdio.h&gt;
int cube(int n)
{
    return n * n * n;
}
void main()
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    printf("Cube of %d = %d", num, cube(num));
}</pre>
<div class="out">Enter a number: 4<br>Cube of 4 = 64</div>`,p:true},

{q:"Write a program to scan and print the 5 array elements using function",
a:`<pre>#include &lt;stdio.h&gt;
void readArray(int arr[], int n)
{
    int i;
    printf("Enter %d elements: ", n);
    for(i = 0; i &lt; n; i++)
        scanf("%d", &amp;arr[i]);
}
void printArray(int arr[], int n)
{
    int i;
    printf("Elements: ");
    for(i = 0; i &lt; n; i++)
        printf("%d ", arr[i]);
}
void main()
{
    int arr[5];
    readArray(arr, 5);
    printArray(arr, 5);
}</pre>
<div class="out">Enter 5 elements: 10 20 30 40 50<br>Elements: 10 20 30 40 50</div>`,p:true},

{q:"Write a program to find area of circle using function",
a:`<pre>#include &lt;stdio.h&gt;
float areaCircle(float r)
{
    return 3.14 * r * r;
}
void main()
{
    float radius;
    printf("Enter radius: ");
    scanf("%f", &amp;radius);
    printf("Area = %.2f", areaCircle(radius));
}</pre>
<div class="out">Enter radius: 5<br>Area = 78.50</div>`,p:true},

{q:"Write a program to find if entered number is positive or negative using function",
a:`<pre>#include &lt;stdio.h&gt;
void checkSign(int n)
{
    if(n &gt; 0)
        printf("%d is Positive", n);
    else if(n &lt; 0)
        printf("%d is Negative", n);
    else
        printf("Number is Zero");
}
void main()
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    checkSign(num);
}</pre>
<div class="out">Enter a number: -5<br>-5 is Negative</div>`,p:true},

{q:"Write a program to multiply and divide two numbers using function",
a:`<pre>#include &lt;stdio.h&gt;
int multiply(int a, int b)
{
    return a * b;
}
float divide(int a, int b)
{
    return (float)a / b;
}
void main()
{
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &amp;a, &amp;b);
    printf("Product = %d\\n", multiply(a, b));
    printf("Division = %.2f", divide(a, b));
}</pre>
<div class="out">Enter two numbers: 10 3<br>Product = 30<br>Division = 3.33</div>`,p:true},

{q:"Write a program to calculate area of rectangle using function",
a:`<pre>#include &lt;stdio.h&gt;
int areaRect(int l, int b)
{
    return l * b;
}
void main()
{
    int len, br;
    printf("Enter length and breadth: ");
    scanf("%d %d", &amp;len, &amp;br);
    printf("Area = %d", areaRect(len, br));
}</pre>
<div class="out">Enter length and breadth: 5 3<br>Area = 15</div>`,p:true},

{q:"Write Difference between call by value and call by reference (ANY 4 Points)",
a:`<table><tr><th>Call by Value</th><th>Call by Reference</th></tr>
<tr><td>Copy of value is passed</td><td>Address of variable is passed</td></tr>
<tr><td>Changes don't affect original</td><td>Changes affect the original variable</td></tr>
<tr><td>Uses normal variables</td><td>Uses pointer variables</td></tr>
<tr><td>Slower (copies data)</td><td>Faster (no copy needed)</td></tr>
<tr><td>Safe, no side effects</td><td>Must be careful with modifications</td></tr></table>
<pre>// Call by Value          // Call by Reference
void swap(int a,int b)    void swap(int *a,int *b)
{                         {
  int t = a;                int t = *a;
  a = b;                    *a = *b;
  b = t;                    *b = t;
}                         }
// Does NOT swap          // Actually swaps</pre>`}
];
module.exports=co4;
