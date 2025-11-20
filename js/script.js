const btnEx01 = document.querySelector("#ex01")
const btnEx02 = document.querySelector("#ex02")
const btnEx03 = document.querySelector("#ex03")
const btnEx04 = document.querySelector("#ex04")
const btnEx05 = document.querySelector("#ex05")
const btnEx06 = document.querySelector("#ex06")
const btnEx07 = document.querySelector("#ex07")
const btnEx08 = document.querySelector("#ex08")
const btnEx09 = document.querySelector("#ex09")
const btnEx10 = document.querySelector("#ex10")
const btnEx11 = document.querySelector("#ex11")
const btnEx12 = document.querySelector("#ex12")
const btnEx13 = document.querySelector("#ex13")
const btnEx14 = document.querySelector("#ex14")
const btnEx15 = document.querySelector("#ex15")



btnEx01.onclick = () => {
    let vetor = []

    for (let i = 0; i < 5; i++) {
        vetor.push(Number(prompt(`Digite o ${i+1}º número:`)))
    }

    alert("Ordem inversa: " + vetor.reverse().join(", "))
}




btnEx02.onclick = () => {
    let soma = 0

    for (let i = 0; i < 10; i++) {
        soma += Number(prompt(`Digite o ${i+1}º número:`))
    }

    alert("Soma total = " + soma)
}




btnEx03.onclick = () => {
    let soma = 0

    for (let i = 0; i < 7; i++) {
        soma += Number(prompt(`Digite o ${i+1}º número:`))
    }

    alert("Média = " + (soma / 7))
}




btnEx04.onclick = () => {
    let pares = 0

    for (let i = 0; i < 5; i++) {
        if (Number(prompt(`Digite o ${i+1}º número:`)) % 2 === 0) {
            pares++
        }
    }

    alert("Quantidade de pares = " + pares)
}



btnEx05.onclick = () => {
    let vetor = []

    for (let i = 0; i < 5; i++) {
        vetor.push(Number(prompt(`Digite o ${i+1}º número:`)))
    }

    alert(`Maior = ${Math.max(...vetor)}\nMenor = ${Math.min(...vetor)}`)
}



btnEx06.onclick = () => {
    let vetor = []

    for (let i = 0; i < 10; i++) {
        vetor.push(Number(prompt(`Digite o ${i+1}º número:`)))
    }

    vetor.sort((a, b) => a - b)

    alert("Ordem crescente: " + vetor.join(", "))
}




btnEx07.onclick = () => {
    let positivos = 0

    for (let i = 0; i < 10; i++) {
        if (Number(prompt(`Digite o ${i+1}º número:`)) > 0) {
            positivos++
        }
    }

    alert("Positivos = " + positivos)
}



btnEx08.onclick = () => {
    let pares = []
    let impares = []

    for (let i = 0; i < 5; i++) {
        let num = Number(prompt(`Digite o ${i+1}º número:`))

        if (num % 2 === 0) pares.push(num)
        else impares.push(num)
    }

    let mediaPares = pares.reduce((a,b)=>a+b,0) / (pares.length || 1)
    let mediaImpares = impares.reduce((a,b)=>a+b,0) / (impares.length || 1)

    alert(`Média dos pares = ${mediaPares}\nMédia dos ímpares = ${mediaImpares}`)
}




btnEx09.onclick = () => {
    let pos = 0, neg = 0

    for (let i = 0; i < 10; i++) {
        let num = Number(prompt(`Digite o ${i+1}º número:`))
        if (num >= 0) pos++
        else neg++
    }

    alert(`Positivos = ${pos}\nNegativos = ${neg}`)
}




btnEx10.onclick = () => {
    let existeZero = false

    for (let i = 0; i < 5; i++) {
        if (Number(prompt(`Digite o ${i+1}º número:`)) === 0) {
            existeZero = true
        }
    }

    alert(existeZero ? "Existe ao menos um zero!" : "Nenhum número é zero.")
}




btnEx11.onclick = () => {
    let somaPos = 0, somaNeg = 0

    for (let i = 0; i < 10; i++) {
        let num = Number(prompt(`Digite o ${i+1}º número:`))

        if (num >= 0) somaPos += num
        else somaNeg += num
    }

    alert(`Soma positivos = ${somaPos}\nSoma negativos = ${somaNeg}`)
}



btnEx12.onclick = () => {
    let vetor = []

    for (let i = 0; i < 5; i++) {
        vetor.push(Number(prompt(`Digite o ${i+1}º número:`)))
    }

    vetor.sort((a, b) => b - a)

    alert("Ordem decrescente: " + vetor.join(", "))
}




btnEx13.onclick = () => {
    let contador = 0

    for (let i = 0; i < 10; i++) {
        let num = Number(prompt(`Digite o ${i+1}º número:`))
        if (num >= 10 && num <= 50) contador++
    }

    alert(`Quantidade entre 10 e 50 = ${contador}`)
}



btnEx14.onclick = () => {
    let pares = []

    for (let i = 0; i < 7; i++) {
        let num = Number(prompt(`Digite o ${i+1}º número:`))
        if (num % 2 === 0) pares.push(num)
    }

    alert("Pares: " + pares.join(", "))
}



btnEx15.onclick = () => {
    let nomes = []

    for (let i = 0; i < 5; i++) {
        nomes.push(prompt(`Digite o ${i+1}º nome:`))
    }

    alert("Ordem alfabética:\n" + nomes.sort().join("\n"))
}
