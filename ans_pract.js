const pract=[
{q:"WAP to check leap year using conditional operator",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int y;
    printf("Enter year: ");
    scanf("%d",&amp;y);
    (y%4==0 &amp;&amp; y%100!=0)||y%400==0 ? printf("%d is Leap Year",y) : printf("%d is Not Leap Year",y);
    return 0;
}</pre><div class="out">Enter year: 2024<br>2024 is Leap Year</div>`},
{q:"WAP to print sum and average of 10 integer array elements",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int arr[10],i,sum=0;
    printf("Enter 10 numbers:\\n");
    for(i=0;i&lt;10;i++){ scanf("%d",&amp;arr[i]); sum+=arr[i]; }
    printf("Sum=%d\\nAverage=%.2f",sum,(float)sum/10);
    return 0;
}</pre>`},
{q:"WAP to calculate sum of max 10 numbers, terminate on negative (break)",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int i,n,sum=0;
    for(i=0;i&lt;10;i++){
        printf("Enter number: "); scanf("%d",&amp;n);
        if(n&lt;0) break;
        sum+=n;
    }
    printf("Sum=%d",sum);
    return 0;
}</pre>`},
{q:"WAP to check prime number",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,i,flag=0;
    printf("Enter number: "); scanf("%d",&amp;n);
    for(i=2;i&lt;=n/2;i++)
        if(n%i==0){ flag=1; break; }
    (flag==0 &amp;&amp; n&gt;1)?printf("%d is Prime",n):printf("%d is Not Prime",n);
    return 0;
}</pre>`},
{q:"WAP to skip negative numbers using continue statement",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int i,n,sum=0;
    for(i=0;i&lt;10;i++){
        printf("Enter number: "); scanf("%d",&amp;n);
        if(n&lt;0) continue;
        sum+=n;
    }
    printf("Sum=%d",sum);
    return 0;
}</pre>`},
{q:"WAP using strcmp and strcpy",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(){
    char s1[50],s2[50];
    printf("Enter string 1: "); scanf("%s",s1);
    printf("Enter string 2: "); scanf("%s",s2);
    printf("strcmp=%d\\n",strcmp(s1,s2));
    strcpy(s2,s1);
    printf("After strcpy, s2=%s",s2);
    return 0;
}</pre>`},
{q:"WAP using strcat and strlen",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(){
    char s1[100],s2[50];
    printf("Enter string 1: "); scanf("%s",s1);
    printf("Enter string 2: "); scanf("%s",s2);
    printf("strlen(s1)=%lu\\n",strlen(s1));
    strcat(s1,s2);
    printf("After strcat: %s",s1);
    return 0;
}</pre>`},
{q:"WAP for sum and average using array of pointers",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int arr[10],*ptr[10],i,sum=0;
    printf("Enter 10 numbers:\\n");
    for(i=0;i&lt;10;i++){ ptr[i]=&amp;arr[i]; scanf("%d",ptr[i]); sum+=*ptr[i]; }
    printf("Sum=%d\\nAverage=%.2f",sum,(float)sum/10);
    return 0;
}</pre>`},
{q:"WAP to find maximum of 3 numbers using logical and relational operators",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a,b,c;
    printf("Enter 3 numbers: "); scanf("%d%d%d",&amp;a,&amp;b,&amp;c);
    if(a&gt;b &amp;&amp; a&gt;c) printf("Max=%d",a);
    else if(b&gt;a &amp;&amp; b&gt;c) printf("Max=%d",b);
    else printf("Max=%d",c);
    return 0;
}</pre>`},
{q:"WAP for player structure passed to function",
a:`<pre>#include &lt;stdio.h&gt;
struct Player{ char pname[50]; int age; float battingavg; char gender; };
void display(struct Player p){
    printf("Name:%s Age:%d Avg:%.2f Gender:%c",p.pname,p.age,p.battingavg,p.gender);
}
int main(){
    struct Player p;
    printf("Name: "); scanf("%s",p.pname);
    printf("Age: "); scanf("%d",&amp;p.age);
    printf("Avg: "); scanf("%f",&amp;p.battingavg);
    printf("Gender: "); scanf(" %c",&amp;p.gender);
    display(p);
    return 0;
}</pre>`},
{q:"WAP to find minimum of 3 numbers",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a,b,c;
    printf("Enter 3 numbers: "); scanf("%d%d%d",&amp;a,&amp;b,&amp;c);
    if(a&lt;b &amp;&amp; a&lt;c) printf("Min=%d",a);
    else if(b&lt;a &amp;&amp; b&lt;c) printf("Min=%d",b);
    else printf("Min=%d",c);
    return 0;
}</pre>`},
{q:"WAP for 3 employee structures - read and print details",
a:`<pre>#include &lt;stdio.h&gt;
struct Employee{ int empid,empage; float empsalary; char empgender; char empname[50]; };
int main(){
    struct Employee e[3]; int i;
    for(i=0;i&lt;3;i++){
        printf("\\nEmployee %d:\\n",i+1);
        printf("Name: "); scanf("%s",e[i].empname);
        printf("ID: "); scanf("%d",&amp;e[i].empid);
        printf("Age: "); scanf("%d",&amp;e[i].empage);
        printf("Salary: "); scanf("%f",&amp;e[i].empsalary);
        printf("Gender(M/F): "); scanf(" %c",&amp;e[i].empgender);
    }
    printf("\\n--- Employee Details ---\\n");
    for(i=0;i&lt;3;i++)
        printf("%s | ID:%d | Age:%d | Salary:%.2f | Gender:%c\\n",
            e[i].empname,e[i].empid,e[i].empage,e[i].empsalary,e[i].empgender);
    return 0;
}</pre>`},
{q:"WAP for student grade using else-if ladder",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int m;
    printf("Enter marks: "); scanf("%d",&amp;m);
    if(m&gt;=90) printf("Grade: A+");
    else if(m&gt;=80) printf("Grade: A");
    else if(m&gt;=70) printf("Grade: B+");
    else if(m&gt;=60) printf("Grade: B");
    else if(m&gt;=50) printf("Grade: C+");
    else if(m&gt;=40) printf("Grade: C");
    else printf("FAIL");
    return 0;
}</pre>`},
{q:"WAP to check strong number",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,t,r,sum=0,i; long f;
    printf("Enter number: "); scanf("%d",&amp;n); t=n;
    while(n!=0){ r=n%10; f=1;
        for(i=1;i&lt;=r;i++) f*=i;
        sum+=f; n/=10;
    }
    (sum==t)?printf("%d is Strong",t):printf("%d is Not Strong",t);
    return 0;
}</pre>`},
{q:"WAP to print sizeof int, float, double, char",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    printf("int: %lu bytes\\n",sizeof(int));
    printf("float: %lu bytes\\n",sizeof(float));
    printf("double: %lu bytes\\n",sizeof(double));
    printf("char: %lu bytes\\n",sizeof(char));
    return 0;
}</pre><div class="out">int: 4 bytes<br>float: 4 bytes<br>double: 8 bytes<br>char: 1 bytes</div>`},
{q:"WAP to sort array in descending order",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a[10],i,j,t,n;
    printf("Enter n: "); scanf("%d",&amp;n);
    printf("Enter elements: ");
    for(i=0;i&lt;n;i++) scanf("%d",&amp;a[i]);
    for(i=0;i&lt;n-1;i++)
        for(j=0;j&lt;n-1-i;j++)
            if(a[j]&lt;a[j+1]){ t=a[j]; a[j]=a[j+1]; a[j+1]=t; }
    printf("Descending: ");
    for(i=0;i&lt;n;i++) printf("%d ",a[i]);
    return 0;
}</pre>`},
{q:"WAP for user-defined function to return square root",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;
float mySqrt(float n){ return sqrt(n); }
int main(){
    float n;
    printf("Enter number: "); scanf("%f",&amp;n);
    printf("Square root = %.2f",mySqrt(n));
    return 0;
}</pre>`},
{q:"WAP using conditional operator for senior citizen check",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int age;
    printf("Enter age: "); scanf("%d",&amp;age);
    (age&gt;=60)?printf("Senior Citizen"):printf("Not Senior Citizen");
    return 0;
}</pre>`},
{q:"WAP to find factorial using function",
a:`<pre>#include &lt;stdio.h&gt;
long factorial(int n){ long f=1; for(int i=1;i&lt;=n;i++) f*=i; return f; }
int main(){
    int n;
    printf("Enter number: "); scanf("%d",&amp;n);
    printf("Factorial of %d = %ld",n,factorial(n));
    return 0;
}</pre>`},
{q:"WAP to demonstrate double pointer",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a=10, *p, **pp;
    p = &amp;a;
    pp = &amp;p;
    printf("Value of a = %d\\n",a);
    printf("Using *p = %d\\n",*p);
    printf("Using **pp = %d\\n",**pp);
    printf("Address of a = %p\\n",&amp;a);
    printf("Value of p = %p\\n",p);
    printf("Value of pp = %p\\n",pp);
    return 0;
}</pre>`},
{q:"WAP to swap two numbers using pointers",
a:`<pre>#include &lt;stdio.h&gt;
void swap(int *a, int *b){ int t=*a; *a=*b; *b=t; }
int main(){
    int x=10,y=20;
    printf("Before: x=%d y=%d\\n",x,y);
    swap(&amp;x,&amp;y);
    printf("After: x=%d y=%d",x,y);
    return 0;
}</pre><div class="out">Before: x=10 y=20<br>After: x=20 y=10</div>`},
{q:"WAP for driving licence eligibility using conditional operator",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int age;
    printf("Enter age: "); scanf("%d",&amp;age);
    (age&gt;=18)?printf("Eligible for Driving Licence"):printf("Not Eligible");
    return 0;
}</pre>`},
{q:"WAP for voting eligibility using conditional operator",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int age;
    printf("Enter age: "); scanf("%d",&amp;age);
    (age&gt;=18)?printf("Eligible for Voting"):printf("Not Eligible for Voting");
    return 0;
}</pre>`},
{q:"WAP for square, cube and square root using 3 user-defined functions",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;
int square(int n){ return n*n; }
int cube(int n){ return n*n*n; }
float sqroot(int n){ return sqrt(n); }
int main(){
    int n;
    printf("Enter number: "); scanf("%d",&amp;n);
    printf("Square = %d\\nCube = %d\\nSqrt = %.2f",square(n),cube(n),sqroot(n));
    return 0;
}</pre>`},
{q:"WAP for area and perimeter of circle using const",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    const float PI=3.14159;
    float r;
    printf("Enter radius: "); scanf("%f",&amp;r);
    printf("Area = %.2f\\nPerimeter = %.2f",PI*r*r,2*PI*r);
    return 0;
}</pre>`},
{q:"WAP for factorial using recursion",
a:`<pre>#include &lt;stdio.h&gt;
int fact(int n){ return(n&lt;=1)?1:n*fact(n-1); }
int main(){
    int n;
    printf("Enter number: "); scanf("%d",&amp;n);
    printf("Factorial = %d",fact(n));
    return 0;
}</pre>`},
{q:"WAP to count digits in a number",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,count=0;
    printf("Enter number: "); scanf("%d",&amp;n);
    while(n!=0){ n/=10; count++; }
    printf("Digits = %d",count);
    return 0;
}</pre>`},
{q:"WAP for book structure passed to function",
a:`<pre>#include &lt;stdio.h&gt;
struct Book{ int isbn,pubyear; float price; char title[50],author[50]; };
void display(struct Book b){
    printf("ISBN:%d Title:%s Author:%s Price:%.2f Year:%d",
        b.isbn,b.title,b.author,b.price,b.pubyear);
}
int main(){
    struct Book b;
    printf("ISBN: "); scanf("%d",&amp;b.isbn);
    printf("Title: "); scanf("%s",b.title);
    printf("Author: "); scanf("%s",b.author);
    printf("Price: "); scanf("%f",&amp;b.price);
    printf("Year: "); scanf("%d",&amp;b.pubyear);
    display(b);
    return 0;
}</pre>`},
{q:"WAP to demonstrate call by value and call by reference",
a:`<pre>#include &lt;stdio.h&gt;
void byValue(int a,int b){ int t=a;a=b;b=t; printf("Inside byValue: a=%d b=%d\\n",a,b); }
void byRef(int *a,int *b){ int t=*a;*a=*b;*b=t; printf("Inside byRef: a=%d b=%d\\n",*a,*b); }
int main(){
    int x=10,y=20;
    byValue(x,y);
    printf("After byValue: x=%d y=%d\\n",x,y);
    byRef(&amp;x,&amp;y);
    printf("After byRef: x=%d y=%d",x,y);
    return 0;
}</pre><div class="out">Inside byValue: a=20 b=10<br>After byValue: x=10 y=20<br>Inside byRef: a=20 b=10<br>After byRef: x=20 y=10</div>`},
{q:"WAP to search element in array of 10 elements",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a[10],key,i,found=0;
    printf("Enter 10 elements: ");
    for(i=0;i&lt;10;i++) scanf("%d",&amp;a[i]);
    printf("Search for: "); scanf("%d",&amp;key);
    for(i=0;i&lt;10;i++)
        if(a[i]==key){ printf("Found at index %d",i); found=1; break; }
    if(!found) printf("Not found");
    return 0;
}</pre>`},
{q:"WAP to count vowels, consonants, digits in a string",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(){
    char s[100]; int v=0,c=0,d=0,i;
    printf("Enter string: "); scanf("%s",s);
    for(i=0;s[i];i++){
        char ch=s[i];
        if(ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'||
           ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U') v++;
        else if((ch&gt;='a'&amp;&amp;ch&lt;='z')||(ch&gt;='A'&amp;&amp;ch&lt;='Z')) c++;
        else if(ch&gt;='0'&amp;&amp;ch&lt;='9') d++;
    }
    printf("Vowels:%d Consonants:%d Digits:%d",v,c,d);
    return 0;
}</pre>`},
{q:"WAP to check Armstrong number",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,t,r,sum=0;
    printf("Enter number: "); scanf("%d",&amp;n); t=n;
    while(n!=0){ r=n%10; sum+=r*r*r; n/=10; }
    (sum==t)?printf("%d is Armstrong",t):printf("%d is Not Armstrong",t);
    return 0;
}</pre>`},
{q:"WAP to check neon number",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,sq,sum=0;
    printf("Enter number: "); scanf("%d",&amp;n);
    sq=n*n;
    while(sq!=0){ sum+=sq%10; sq/=10; }
    (sum==n)?printf("%d is Neon",n):printf("%d is Not Neon",n);
    return 0;
}</pre><div class="note">Neon number: sum of digits of its square equals the number. E.g., 9: 9²=81, 8+1=9</div>`},
{q:"WAP to check perfect number",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,i,sum=0;
    printf("Enter number: "); scanf("%d",&amp;n);
    for(i=1;i&lt;n;i++) if(n%i==0) sum+=i;
    (sum==n)?printf("%d is Perfect",n):printf("%d is Not Perfect",n);
    return 0;
}</pre>`},
{q:"WAP for sum of digits using do-while",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n,sum=0;
    printf("Enter number: "); scanf("%d",&amp;n);
    do{ sum+=n%10; n/=10; }while(n!=0);
    printf("Sum of digits = %d",sum);
    return 0;
}</pre>`},
{q:"WAP for Mobile structure - array of 5",
a:`<pre>#include &lt;stdio.h&gt;
struct Mobile{ char name[50]; int model_id; float cost; };
int main(){
    struct Mobile m[5]; int i;
    for(i=0;i&lt;5;i++){
        printf("Mobile %d - Name: ",i+1); scanf("%s",m[i].name);
        printf("Model ID: "); scanf("%d",&amp;m[i].model_id);
        printf("Cost: "); scanf("%f",&amp;m[i].cost);
    }
    printf("\\n--- Mobile Details ---\\n");
    for(i=0;i&lt;5;i++)
        printf("%s | Model:%d | Cost:%.2f\\n",m[i].name,m[i].model_id,m[i].cost);
    return 0;
}</pre>`},
{q:"WAP for determinant of 2x2 matrix",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a[2][2],i,j;
    printf("Enter 2x2 matrix:\\n");
    for(i=0;i&lt;2;i++) for(j=0;j&lt;2;j++) scanf("%d",&amp;a[i][j]);
    printf("Determinant = %d",a[0][0]*a[1][1]-a[0][1]*a[1][0]);
    return 0;
}</pre>`},
{q:"WAP to add/subtract 3x3 matrices",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a[3][3],b[3][3],i,j;
    printf("Enter matrix A (3x3):\\n");
    for(i=0;i&lt;3;i++) for(j=0;j&lt;3;j++) scanf("%d",&amp;a[i][j]);
    printf("Enter matrix B (3x3):\\n");
    for(i=0;i&lt;3;i++) for(j=0;j&lt;3;j++) scanf("%d",&amp;b[i][j]);
    printf("Sum:\\n");
    for(i=0;i&lt;3;i++){ for(j=0;j&lt;3;j++) printf("%d ",a[i][j]+b[i][j]); printf("\\n"); }
    printf("Difference:\\n");
    for(i=0;i&lt;3;i++){ for(j=0;j&lt;3;j++) printf("%d ",a[i][j]-b[i][j]); printf("\\n"); }
    return 0;
}</pre>`},
{q:"WAP to sort in lexicographical order",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(){
    char s[5][50],t[50]; int i,j;
    printf("Enter 5 words:\\n");
    for(i=0;i&lt;5;i++) scanf("%s",s[i]);
    for(i=0;i&lt;4;i++)
        for(j=i+1;j&lt;5;j++)
            if(strcmp(s[i],s[j])&gt;0){ strcpy(t,s[i]); strcpy(s[i],s[j]); strcpy(s[j],t); }
    printf("Sorted:\\n");
    for(i=0;i&lt;5;i++) printf("%s\\n",s[i]);
    return 0;
}</pre>`},
{q:"WAP to remove non-alphabets from string",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    char s[100],r[100]; int i,j=0;
    printf("Enter string: "); scanf("%s",s);
    for(i=0;s[i];i++)
        if((s[i]&gt;='a'&amp;&amp;s[i]&lt;='z')||(s[i]&gt;='A'&amp;&amp;s[i]&lt;='Z'))
            r[j++]=s[i];
    r[j]='\\0';
    printf("Result: %s",r);
    return 0;
}</pre>`},
{q:"WAP to reverse a string",
a:`<pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(){
    char s[100]; int i,len;
    printf("Enter string: "); scanf("%s",s);
    len=strlen(s);
    printf("Reversed: ");
    for(i=len-1;i&gt;=0;i--) printf("%c",s[i]);
    return 0;
}</pre>`},
{q:"WAP for frequency of character in string",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    char s[100],ch; int i,count=0;
    printf("Enter string: "); scanf("%s",s);
    printf("Enter char: "); scanf(" %c",&amp;ch);
    for(i=0;s[i];i++) if(s[i]==ch) count++;
    printf("Frequency of '%c' = %d",ch,count);
    return 0;
}</pre>`},
{q:"WAP for transpose of 2x2 matrix",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a[2][2],i,j;
    printf("Enter 2x2 matrix:\\n");
    for(i=0;i&lt;2;i++) for(j=0;j&lt;2;j++) scanf("%d",&amp;a[i][j]);
    printf("Transpose:\\n");
    for(i=0;i&lt;2;i++){ for(j=0;j&lt;2;j++) printf("%d ",a[j][i]); printf("\\n"); }
    return 0;
}</pre>`},
{q:"WAP for even/odd and positive/negative using switch case",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int n;
    printf("Enter number: "); scanf("%d",&amp;n);
    switch(n%2){
        case 0: printf("%d is Even\\n",n); break;
        default: printf("%d is Odd\\n",n);
    }
    if(n&gt;0) printf("%d is Positive",n);
    else if(n&lt;0) printf("%d is Negative",n);
    else printf("Zero");
    return 0;
}</pre>`},
{q:"WAP to sort 5 numbers in ascending order",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a[5],i,j,t;
    printf("Enter 5 numbers: ");
    for(i=0;i&lt;5;i++) scanf("%d",&amp;a[i]);
    for(i=0;i&lt;4;i++) for(j=0;j&lt;4-i;j++)
        if(a[j]&gt;a[j+1]){ t=a[j]; a[j]=a[j+1]; a[j+1]=t; }
    printf("Ascending: ");
    for(i=0;i&lt;5;i++) printf("%d ",a[i]);
    return 0;
}</pre>`},
{q:"WAP for max/min/add/sub/mul/div of two numbers using pointers",
a:`<pre>#include &lt;stdio.h&gt;
int main(){
    int a,b,*p1=&amp;a,*p2=&amp;b;
    printf("Enter two numbers: "); scanf("%d%d",&amp;a,&amp;b);
    printf("Max = %d\\n",(*p1&gt;*p2)?*p1:*p2);
    printf("Min = %d\\n",(*p1&lt;*p2)?*p1:*p2);
    printf("Add = %d\\n",*p1+*p2);
    printf("Sub = %d\\n",*p1-*p2);
    printf("Mul = %d\\n",(*p1)*(*p2));
    printf("Div = %.2f",(float)*p1/ *p2);
    return 0;
}</pre>`}
];
module.exports=pract;
