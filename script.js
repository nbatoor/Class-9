var text="Hello";
document.write(text.toUpperCase()+"<br>");
document.write(text.toLowerCase()+"<br>");
document.write(text.startsWith('h')+"<br>");
var sen="I love coding";
var patt=new RegExp("cod")
var res=patt.test("sen")
document.write(res)
document.write("<br>")
for (i=0;i<5;i++)
{
    document.write("Noyan"+"<br>")
}
document.write("<br>")
var option=prompt("Enter your choice:")
switch(option)
{
    case "1":
    document.write("hello/hi");
    break;
    case "2":
    document.write("bye/goodbye")
    break;
}