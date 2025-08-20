var fruit=['apple',"kiwi",'peach']
for(i=0;i<fruit.length;i++)
{
    document.write(fruit[i]+"<br>")
}
document.write(fruit.join("#")+"<br>")
fruit.pop()
document.write(fruit.join("#") + "<br>")
function add (a,b)
{
    return a+b;
} 
function average(a,b)
{
return add (a,b)/2
}
let result=average(5,7)
document.write(result);
