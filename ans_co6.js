const co6=[
{q:"Distinguish between array and structure based on any 4 parameters",
a:`<table><tr><th>Parameter</th><th>Array</th><th>Structure</th></tr>
<tr><td>Data Type</td><td>Stores same data type elements</td><td>Stores different data type elements</td></tr>
<tr><td>Keyword</td><td>No keyword needed</td><td>Uses 'struct' keyword</td></tr>
<tr><td>Access</td><td>Accessed using index (arr[0])</td><td>Accessed using dot operator (s.name)</td></tr>
<tr><td>Declaration</td><td>int arr[5];</td><td>struct student s;</td></tr>
<tr><td>Memory</td><td>Contiguous same-size blocks</td><td>Contiguous different-size blocks</td></tr></table>`},

{q:"Define array",
a:`<div class="def"><strong>Array</strong> is a collection of elements of the <strong>same data type</strong> stored in contiguous memory locations. It allows storing multiple values under a single variable name, accessed using an index.</div>
<p><strong>Syntax:</strong> <code>datatype array_name[size];</code></p>
<pre>int marks[5] = {90, 85, 78, 92, 88};</pre>
<div class="note">Array index starts from 0. First element: marks[0], Last element: marks[4]</div>`},

{q:"Define structure",
a:`<div class="def"><strong>Structure</strong> is a user-defined data type that groups <strong>different data types</strong> under a single name. It is declared using the <code>struct</code> keyword.</div>
<pre>struct Student
{
    char name[50];
    int roll_no;
    float marks;
};
struct Student s1 = {"Daksh", 1, 95.5};</pre>`},

{q:"Write syntax for accessing data members of a Structure",
a:`<p><strong>Syntax:</strong> <code>structure_variable.member_name</code></p>
<pre>struct Student
{
    char name[50];
    int roll;
};
void main()
{
    struct Student s;
    // Accessing using dot operator
    strcpy(s.name, "Daksh");
    s.roll = 101;
    printf("Name: %s\\n", s.name);
    printf("Roll: %d", s.roll);
}</pre>`},

{q:"Explain reference operator and dereference operator w.r.t. pointer with example program",
a:`<div class="def"><strong>Reference operator (&amp;):</strong> Returns the memory address of a variable.</div>
<div class="def"><strong>Dereference operator (*):</strong> Accesses the value stored at a memory address.</div>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10;
    int *ptr;
    ptr = &amp;a;       // &amp; gives address of a
    printf("Address of a = %p\\n", &amp;a);
    printf("Value of ptr = %p\\n", ptr);
    printf("Value at ptr = %d\\n", *ptr);  // * gives value
}</pre>
<div class="out">Address of a = 0x7ffd5c<br>Value of ptr = 0x7ffd5c<br>Value at ptr = 10</div>`},

{q:"Write a program to multiply and divide two numbers using pointers.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int a, b;
    int *p1, *p2;
    printf("Enter two numbers: ");
    scanf("%d %d", &amp;a, &amp;b);
    p1 = &amp;a;
    p2 = &amp;b;
    printf("Product = %d\\n", (*p1) * (*p2));
    printf("Division = %.2f", (float)(*p1) / (*p2));
}</pre>
<div class="out">Enter two numbers: 10 3<br>Product = 30<br>Division = 3.33</div>`,p:true},

{q:"Write a program to store and display name, matches played and goals scored by a hockey player using structure",
a:`<pre>#include &lt;stdio.h&gt;
struct Player
{
    char name[50];
    int matches;
    int goals;
};
void main()
{
    struct Player p;
    printf("Enter name: ");
    fgets(p.name, sizeof(p.name), stdin);
    printf("Enter matches played: ");
    scanf("%d", &amp;p.matches);
    printf("Enter goals scored: ");
    scanf("%d", &amp;p.goals);
    printf("\\n--- Player Details ---\\n");
    printf("Name: %s\\n", p.name);
    printf("Matches: %d\\n", p.matches);
    printf("Goals: %d\\n", p.goals);
}</pre>`,p:true},

{q:"Write a program to create structure Customer and read & display: Custname, Custcontact, Custcity.",
a:`<pre>#include &lt;stdio.h&gt;
struct Customer
{
    char name[50];
    long contact;
    char city[30];
};
void main()
{
    struct Customer c;
    printf("Enter name: "); fgets(c.name, sizeof(c.name), stdin);
    printf("Enter contact: "); scanf("%ld", &amp;c.contact);
    getchar();
    printf("Enter city: "); fgets(c.city, sizeof(c.city), stdin);
    printf("\\n--- Customer Details ---\\n");
    printf("Name: %s\\nContact: %ld\\nCity: %s",
           c.name, c.contact, c.city);
}</pre>`,p:true},

{q:"Write a program to create structure Bank account and read & display: Accountno, AccountHolder, Accountbalance",
a:`<pre>#include &lt;stdio.h&gt;
struct BankAccount
{
    int accNo;
    char holder[50];
    float balance;
};
void main()
{
    struct BankAccount b;
    printf("Enter Account No: "); scanf("%d", &amp;b.accNo);
    getchar();
    printf("Enter Holder Name: "); fgets(b.holder, sizeof(b.holder), stdin);
    printf("Enter Balance: "); scanf("%f", &amp;b.balance);
    printf("\\n--- Account Details ---\\n");
    printf("Acc No: %d\\nHolder: %s\\nBalance: %.2f",
           b.accNo, b.holder, b.balance);
}</pre>`,p:true},

{q:"Create structure Employee with Ename, EID, Esalary. Scan data for 3 employees and print (array of structure)",
a:`<pre>#include &lt;stdio.h&gt;
struct Employee
{
    char name[50];
    int id;
    float salary;
};
void main()
{
    struct Employee emp[3];
    int i;
    for(i = 0; i &lt; 3; i++)
    {
        printf("\\nEmployee %d:\\n", i+1);
        printf("Enter Name: "); scanf("%s", emp[i].name);
        printf("Enter ID: "); scanf("%d", &amp;emp[i].id);
        printf("Enter Salary: "); scanf("%f", &amp;emp[i].salary);
    }
    printf("\\n--- Employee Details ---\\n");
    for(i = 0; i &lt; 3; i++)
        printf("Name: %s | ID: %d | Salary: %.2f\\n",
               emp[i].name, emp[i].id, emp[i].salary);
}</pre>`,p:true},

{q:"Explain nested structure and array of structure with syntax and example",
a:`<p><strong>Nested Structure:</strong> A structure within another structure.</p>
<pre>struct Date { int day, month, year; };
struct Student
{
    char name[50];
    struct Date dob;  // Nested structure
};
void main()
{
    struct Student s = {"Daksh", {15, 5, 2005}};
    printf("Name: %s\\n", s.name);
    printf("DOB: %d/%d/%d", s.dob.day, s.dob.month, s.dob.year);
}</pre>
<p><strong>Array of Structure:</strong> Multiple structure variables stored as an array.</p>
<pre>struct Student arr[5];  // Array of 5 students
for(int i=0; i&lt;5; i++)
    scanf("%s %d", arr[i].name, &amp;arr[i].roll);</pre>`},

{q:"Define Pointer. Write syntax for pointer declaration",
a:`<div class="def"><strong>Pointer</strong> is a variable that stores the <strong>memory address</strong> of another variable.</div>
<p><strong>Syntax:</strong> <code>datatype *pointer_name;</code></p>
<pre>#include &lt;stdio.h&gt;
void main()
{
    int a = 10;
    int *ptr = &amp;a;  // ptr stores address of a
    printf("Value of a = %d\\n", a);
    printf("Address of a = %p\\n", &amp;a);
    printf("Value of ptr = %p\\n", ptr);
    printf("Value at ptr = %d\\n", *ptr);
}</pre>`},

{q:"Write use of * and & operator in pointer",
a:`<table><tr><th>Operator</th><th>Name</th><th>Use</th></tr>
<tr><td>&amp;</td><td>Address-of (Reference)</td><td>Returns the memory address of a variable</td></tr>
<tr><td>*</td><td>Dereference</td><td>Accesses value stored at the address</td></tr></table>
<pre>int a = 25;
int *ptr = &amp;a;   // &amp;a gives address of a
printf("%d", *ptr);  // *ptr gives value at address = 25</pre>`},

{q:"Write a program to add and subtract two numbers using pointers",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int a, b, sum, diff;
    int *p1, *p2;
    printf("Enter two numbers: ");
    scanf("%d %d", &amp;a, &amp;b);
    p1 = &amp;a;
    p2 = &amp;b;
    sum = *p1 + *p2;
    diff = *p1 - *p2;
    printf("Sum = %d\\n", sum);
    printf("Difference = %d", diff);
}</pre>
<div class="out">Enter two numbers: 25 10<br>Sum = 35<br>Difference = 15</div>`,p:true},

{q:"Write a program to swap 2 numbers using call by reference",
a:`<pre>#include &lt;stdio.h&gt;
void swap(int *a, int *b)
{
    int temp = *a;
    *a = *b;
    *b = temp;
}
void main()
{
    int x = 10, y = 20;
    printf("Before: x=%d, y=%d\\n", x, y);
    swap(&amp;x, &amp;y);
    printf("After:  x=%d, y=%d\\n", x, y);
}</pre>
<div class="out">Before: x=10, y=20<br>After:  x=20, y=10</div>`,p:true},

{q:"Write a program to find the maximum number between two numbers using a pointer.",
a:`<pre>#include &lt;stdio.h&gt;
void main()
{
    int a, b, *p1, *p2;
    printf("Enter two numbers: ");
    scanf("%d %d", &amp;a, &amp;b);
    p1 = &amp;a;
    p2 = &amp;b;
    if(*p1 &gt; *p2)
        printf("Maximum = %d", *p1);
    else
        printf("Maximum = %d", *p2);
}</pre>
<div class="out">Enter two numbers: 15 25<br>Maximum = 25</div>`,p:true},

{q:"Difference between structure and union (ANY 4 Points)",
a:`<table><tr><th>Structure</th><th>Union</th></tr>
<tr><td>Uses <code>struct</code> keyword</td><td>Uses <code>union</code> keyword</td></tr>
<tr><td>Each member has own memory</td><td>All members share same memory</td></tr>
<tr><td>Size = sum of all members</td><td>Size = size of largest member</td></tr>
<tr><td>All members can be accessed at once</td><td>Only one member accessible at a time</td></tr>
<tr><td>More memory required</td><td>Less memory required</td></tr></table>`}
];
module.exports=co6;
