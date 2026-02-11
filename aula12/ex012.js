const agora = new Date()
const hora = agora.getHours();
console.log(`Agora é exatamente ${hora} horas.`)

if (hora < 12) {
    console.log('Bom Dia!')
} else if (hora <= 18){
    console.log('Boa Tarde!')
} else {
    console.log('Boa Noite!')
}