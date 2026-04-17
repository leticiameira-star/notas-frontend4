let alunos=[];

document.getElementById("btnCadastrar").addEventListener("click",cadastrarAluno);

    function cadastrarAluno(){
        let Nome = document.getElementById('Nome').value;
        let nota1 = document.getElementById('nota1').value;
        let nota2 = document.getElementById('nota2').value;

    
        if (Nome === "" || nota1 === "" || nota2 == "" ){
        alert("Preencha todos os corpos ");
        return;
        }
    let n1 = Number(nota1);
    let n2 = Number(nota2);
    let media = (n1 + n2) / 2;
    let status = media >= 7? " Aprovado " : " Reprovado ";

        let aluno={
        Nome:Nome,
        nota1:Number(nota1),
        nota2:Number(nota2),
        media:Number(media),
        status:status,
    };
        alunos.push(aluno);
        limparCorpos();
        exibirTudo(alunos);
    }
 
function exibirTudo(lista) {
    let texto = lista.map(a => `
        <div class="aluno-card"> <strong> ${a.Nome}</strong><br>
            Notas: ${a.nota1} e ${a.nota2} | Média: ${a.media}<br>
            | Status: ${a.status}  
        </div>
    `).join("");
    document.getElementById("listaTudo").innerHTML = texto;
}
    function limparCorpos(){
        document.getElementById('Nome').value = "";
        document.getElementById('nota1').value = "";
        document.getElementById('nota2').value = "";
        document.getElementById('Nome').focus();

    }
