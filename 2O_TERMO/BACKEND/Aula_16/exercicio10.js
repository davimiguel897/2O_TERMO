alunos = []

alunos.push("Ana")
alunos.push("Bruno")
alunos.push("Carlos")
alunos.push("Daniela")
alunos.push("Eduardo")

console.log("Lista de alunos:")
alunos.forEach((aluno, index) => {
    console.log(`${index + 1}. ${aluno}`)
})
console.log(`Total: ${alunos.length}`)
