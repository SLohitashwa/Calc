function Append(value)
{
    document.getElementById("display").value+=value;
}

function Clear()
{
    document.getElementById("display").value = " ";
}

function Result()
{
    expr = document.getElementById("display").value;
    exp=document.getElementById('display').value=eval(expr);
}