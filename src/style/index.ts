import styled from "styled-components";

export const MyForm=styled.form`
display:flex;
flex-direction:column;
align-items:baseline;
margin-left:20px;
row-gap:20px;
input{
    width:90%;
    padding:10px;
    border-radius:8px;
    background-color: #52ACFF;
    background-image: linear-gradient(180deg, #52ACFF 12%, #FFE32C 99%);
    &::placoholder{
            color:red;
        }
    &:hover{
        background:skyblue;
    }

}
button{
  
    padding:10px;
    border-radius:15px;
    letter-spacing:3px;
    font-size:18px;
    font-family:cursive;
}
`
export const MyDivs=styled.div`
width:100%;
display:flex;
flex-direction:column;
align-items:center;
row-gap:20px;
`
export const ADDForms=styled.form`
display:flex;
flex-direction:column;
align-items:center;
row-gap:10px;
input{
    padding:10px;
    border-radius:5px;
    background:#8cb3d9;
    &:hover{
        background:#cccc00;
    }
}
button{
    width:120px;
    background:#336699;
    font-size:18px;
    padding:7px;
    border-radius:5px;
    &:hover{
        background:none;
    }
}
select{
    width:190px;
    border-radius:10px;
    option{
    border-radius:10px;

    }
}
`
export const MyTab=styled.table`
border-collapse:collapse;
background-color: #52ACFF;
background-image: linear-gradient(100deg, #52ACFF 12%, #FFE32C 99%);
th{
    border:1px solid black;
    padding:10px;

}
td{
    border:1px solid black;
    padding:10px;

}
button{
    color:bisque;
    border-radius:7px;
    padding:5px;
    background: #ff1a1a;
}
`