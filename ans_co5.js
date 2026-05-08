const co5=[
{q:"Write a 'C' program to find sum and average of 'N' numbers using arrays",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int n, i, sum = 0;
    float avg;
    printf("Enter N: ");
    scanf("%d", &amp;n);
    int arr[n];
    printf("Enter %d numbers:\\n", n);
    for(i = 0; i &lt; n; i++)
    {
        scanf("%d", &amp;arr[i]);
        sum += arr[i];
    }
    avg = (float)sum / n;
    printf("Sum = %d\\nAverage = %.2f", sum, avg);
}</pre>
<div class="out">Enter N: 5<br>Enter 5 numbers: 10 20 30 40 50<br>Sum = 150<br>Average = 30.00</div>`,p:true},

{q:"Write program to search an element from an array of 5 elements",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int arr[5], key, i, found = 0;
    printf("Enter 5 elements: ");
    for(i = 0; i &lt; 5; i++)
        scanf("%d", &amp;arr[i]);
    printf("Enter element to search: ");
    scanf("%d", &amp;key);
    for(i = 0; i &lt; 5; i++)
    {
        if(arr[i] == key)
        {
            printf("Found at position %d", i+1);
            found = 1;
            break;
        }
    }
    if(!found)
        printf("Element not found");
}</pre>
<div class="out">Enter 5 elements: 10 20 30 40 50<br>Enter element to search: 30<br>Found at position 3</div>`,p:true},

{q:"Write program to sort the user input 5 numbers in Ascending order using array.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int arr[5], i, j, temp;
    printf("Enter 5 numbers: ");
    for(i = 0; i &lt; 5; i++)
        scanf("%d", &amp;arr[i]);
    // Bubble Sort
    for(i = 0; i &lt; 4; i++)
    {
        for(j = 0; j &lt; 4-i; j++)
        {
            if(arr[j] &gt; arr[j+1])
            {
                temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
    printf("Ascending order: ");
    for(i = 0; i &lt; 5; i++)
        printf("%d ", arr[i]);
}</pre>
<div class="out">Enter 5 numbers: 50 20 40 10 30<br>Ascending order: 10 20 30 40 50</div>`,p:true},

{q:"Write a program to find determinant of 2*2 order matrix with output",
a:`<div class="def"><strong>Determinant of 2×2 matrix:</strong> |A| = (a[0][0] × a[1][1]) - (a[0][1] × a[1][0])</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a[2][2], det, i, j;
    printf("Enter 4 elements of 2x2 matrix:\\n");
    for(i = 0; i &lt; 2; i++)
        for(j = 0; j &lt; 2; j++)
            scanf("%d", &amp;a[i][j]);
    det = (a[0][0]*a[1][1]) - (a[0][1]*a[1][0]);
    printf("Determinant = %d", det);
}</pre>
<div class="out">Enter 4 elements of 2x2 matrix:<br>1 2<br>3 4<br>Determinant = -2</div>`,p:true},

{q:"Write program to sort the user input 5 numbers in Descending order using array.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int arr[5], i, j, temp;
    printf("Enter 5 numbers: ");
    for(i = 0; i &lt; 5; i++)
        scanf("%d", &amp;arr[i]);
    for(i = 0; i &lt; 4; i++)
        for(j = 0; j &lt; 4-i; j++)
            if(arr[j] &lt; arr[j+1])  // Change &gt; to &lt; for descending
            {
                temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
    printf("Descending: ");
    for(i = 0; i &lt; 5; i++)
        printf("%d ", arr[i]);
}</pre>
<div class="out">Enter 5 numbers: 10 50 30 20 40<br>Descending: 50 40 30 20 10</div>`,p:true},

{q:"Write a program to scan 10 numbers and display square of odd numbers only.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int arr[10], i;
    printf("Enter 10 numbers:\\n");
    for(i = 0; i &lt; 10; i++)
        scanf("%d", &amp;arr[i]);
    printf("Square of odd numbers:\\n");
    for(i = 0; i &lt; 10; i++)
        if(arr[i] % 2 != 0)
            printf("%d² = %d\\n", arr[i], arr[i]*arr[i]);
}</pre>
<div class="out">Square of odd numbers:<br>3² = 9<br>5² = 25<br>7² = 49</div>`,p:true},

{q:"Write a program to scan 10 numbers and display Sum of odd numbers only.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int arr[10], i, sum = 0;
    printf("Enter 10 numbers:\\n");
    for(i = 0; i &lt; 10; i++)
        scanf("%d", &amp;arr[i]);
    for(i = 0; i &lt; 10; i++)
        if(arr[i] % 2 != 0)
            sum += arr[i];
    printf("Sum of odd numbers = %d", sum);
}</pre>`,p:true},

{q:"Write a 'C' program to add all elements of (3*3) order matrix with output",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int a[3][3], i, j, sum = 0;
    printf("Enter 3x3 matrix elements:\\n");
    for(i = 0; i &lt; 3; i++)
        for(j = 0; j &lt; 3; j++)
            scanf("%d", &amp;a[i][j]);
    for(i = 0; i &lt; 3; i++)
        for(j = 0; j &lt; 3; j++)
            sum += a[i][j];
    printf("Sum of all elements = %d", sum);
}</pre>
<div class="out">Enter 3x3 matrix elements:<br>1 2 3<br>4 5 6<br>7 8 9<br>Sum of all elements = 45</div>`,p:true},

{q:"Write a C program for the transpose of a 3*3 order matrix with output",
a:`<div class="def"><strong>Transpose:</strong> Rows become columns and columns become rows.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a[3][3], i, j;
    printf("Enter 3x3 matrix:\\n");
    for(i = 0; i &lt; 3; i++)
        for(j = 0; j &lt; 3; j++)
            scanf("%d", &amp;a[i][j]);
    printf("Transpose:\\n");
    for(i = 0; i &lt; 3; i++)
    {
        for(j = 0; j &lt; 3; j++)
            printf("%d ", a[j][i]);  // swap i,j
        printf("\\n");
    }
}</pre>`,p:true},

{q:"Write a program to scan 10 numbers and display cube of even numbers only.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int arr[10], i;
    printf("Enter 10 numbers:\\n");
    for(i = 0; i &lt; 10; i++)
        scanf("%d", &amp;arr[i]);
    printf("Cube of even numbers:\\n");
    for(i = 0; i &lt; 10; i++)
        if(arr[i] % 2 == 0)
            printf("%d³ = %d\\n", arr[i], arr[i]*arr[i]*arr[i]);
}</pre>`,p:true},

{q:"Write program to reverse a string and find frequency of character in a string",
a:`<pre>// Reverse a string
#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
void main()
{
    char str[100], rev[100];
    int i, len;
    printf("Enter string: ");
    fgets(str, sizeof(str), stdin);
    len = strlen(str);
    for(i = 0; i &lt; len; i++)
        rev[i] = str[len-1-i];
    rev[len] = '\\0';
    printf("Reversed: %s\\n", rev);

    // Frequency of a character
    char ch;
    int count = 0;
    printf("Enter character to find: ");
    scanf("%c", &amp;ch);
    for(i = 0; i &lt; len; i++)
        if(str[i] == ch)
            count++;
    printf("Frequency of '%c' = %d", ch, count);
}</pre>`,p:true},

{q:"Write program to find number of vowels, consonants, digits and white spaces.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    char str[100];
    int v=0, c=0, d=0, w=0, i=0;
    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);
    while(str[i] != '\\0')
    {
        if(str[i]=='a'||str[i]=='e'||str[i]=='i'||
           str[i]=='o'||str[i]=='u'||str[i]=='A'||
           str[i]=='E'||str[i]=='I'||str[i]=='O'||
           str[i]=='U')
            v++;
        else if((str[i]&gt;='a'&amp;&amp;str[i]&lt;='z')||
                (str[i]&gt;='A'&amp;&amp;str[i]&lt;='Z'))
            c++;
        else if(str[i]&gt;='0'&amp;&amp;str[i]&lt;='9')
            d++;
        else if(str[i]==' ')
            w++;
        i++;
    }
    printf("Vowels: %d\\nConsonants: %d\\n", v, c);
    printf("Digits: %d\\nSpaces: %d", d, w);
}</pre>`,p:true},

{q:"Illustrate string functions: string copy, string compare, string lower, string upper",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
void main()
{
    char s1[50] = "Hello", s2[50];

    // strcpy - copies s1 into s2
    strcpy(s2, s1);
    printf("strcpy: %s\\n", s2);  // Hello

    // strcmp - compares two strings
    int r = strcmp(s1, s2);
    printf("strcmp: %d\\n", r);   // 0 (equal)

    // strlwr - converts to lowercase
    printf("strlwr: %s\\n", strlwr(s1));  // hello

    // strupr - converts to uppercase
    printf("strupr: %s\\n", strupr(s2));  // HELLO
}</pre>
<table><tr><th>Function</th><th>Syntax</th><th>Use</th></tr>
<tr><td>strcpy()</td><td>strcpy(dest, src)</td><td>Copies src to dest</td></tr>
<tr><td>strcmp()</td><td>strcmp(s1, s2)</td><td>Returns 0 if equal</td></tr>
<tr><td>strlwr()</td><td>strlwr(str)</td><td>Converts to lowercase</td></tr>
<tr><td>strupr()</td><td>strupr(str)</td><td>Converts to uppercase</td></tr></table>`},

{q:"Illustrate string functions: string compare, string length, string lower, string copy",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
void main()
{
    char s1[50] = "Program", s2[50];
    printf("strlen: %lu\\n", strlen(s1));   // 7
    strcpy(s2, s1);
    printf("strcpy: %s\\n", s2);            // Program
    printf("strcmp: %d\\n", strcmp(s1,s2));   // 0
    printf("strlwr: %s\\n", strlwr(s1));    // program
}</pre>`},

{q:"Define String. Write syntax of string declaration",
a:`<div class="def"><strong>String:</strong> A sequence of characters terminated by a null character ('\\0'). In C, strings are arrays of characters.</div>
<p><strong>Syntax:</strong></p>
<pre>char string_name[size];

// Examples:
char name[20];
char city[] = "Mumbai";
char greeting[50] = "Hello World";
char ch[] = {'H','i','\\0'};</pre>
<div class="note">The null character '\\0' marks the end of the string. Array size should be at least string length + 1.</div>`}
];
module.exports=co5;
